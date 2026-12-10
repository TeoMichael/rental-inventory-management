import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";
import { describe, expect, it } from "vitest";
import { translate } from "../src/lib/i18n";
import { vi } from "../src/lib/i18n/vi";

function files(directory: string): string[] {
  return readdirSync(directory).flatMap((name) => {
    const path = join(directory, name);
    if (statSync(path).isDirectory()) return files(path);
    return /\.tsx?$/.test(name) ? [path] : [];
  });
}
function parse(path: string) {
  return ts.createSourceFile(
    path,
    readFileSync(path, "utf8"),
    ts.ScriptTarget.Latest,
    true,
    path.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
}
/** String literals an expression can evaluate to, through ?: and parentheses. */
function literals(node: ts.Node): string[] {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node))
    return [node.text];
  if (ts.isParenthesizedExpression(node)) return literals(node.expression);
  if (ts.isConditionalExpression(node))
    return [...literals(node.whenTrue), ...literals(node.whenFalse)];
  return [];
}
function collect(
  paths: string[],
  match: (call: ts.CallExpression | ts.NewExpression) => ts.Node | undefined,
): Set<string> {
  const found = new Set<string>();
  for (const path of paths) {
    const visit = (node: ts.Node) => {
      if (ts.isCallExpression(node) || ts.isNewExpression(node)) {
        const argument = match(node);
        if (argument) literals(argument).forEach((text) => found.add(text));
      }
      ts.forEachChild(node, visit);
    };
    visit(parse(path));
  }
  return found;
}
const name = (node: ts.CallExpression | ts.NewExpression) =>
  ts.isIdentifier(node.expression) ? node.expression.text : "";

describe("Vietnamese interface", () => {
  it("has a translation for every interface string", () => {
    const keys = collect(
      [...files("src/components"), ...files("src/app")],
      (call) =>
        ["t", "translate"].includes(name(call))
          ? call.arguments?.[0]
          : undefined,
    );
    expect(keys.size).toBeGreaterThan(400);
    const missing = [...keys].filter((key) => !(key in vi));
    expect(missing).toEqual([]);
  });

  it("translates every fixed message the data layer can show", () => {
    const internal = new Set([
      "Upstream redirects are not allowed.",
      "Workspace is unavailable.",
    ]);
    const messages = collect(
      [...files("src/lib"), ...files("src/components")],
      (call) => {
        if (name(call) === "Error") return call.arguments?.[0];
        if (name(call) === "UploadError") return call.arguments?.[1];
        if (
          ["setError", "setMessage", "setStatus", "notify"].includes(name(call))
        )
          return call.arguments?.[0];
        return undefined;
      },
    );
    const firebase = parse("src/lib/format.ts");
    const visit = (node: ts.Node) => {
      if (
        ts.isPropertyAssignment(node) &&
        ts.isStringLiteral(node.initializer) &&
        node.initializer.text.includes(" ")
      )
        messages.add(node.initializer.text);
      ts.forEachChild(node, visit);
    };
    visit(firebase);
    const untranslated = [...messages].filter(
      (message) =>
        message.trim() &&
        !internal.has(message) &&
        translate(message, "vi") === message,
    );
    expect(untranslated).toEqual([]);
  });

  it("translates messages that embed values", () => {
    expect(translate("Property name is required.", "vi")).toBe(
      "Tên nhà là bắt buộc.",
    );
    expect(translate("Room name must be 200 characters or fewer.", "vi")).toBe(
      "Tên phòng tối đa 200 ký tự.",
    );
    expect(translate("This property has been archived.", "vi")).toBe(
      "Căn nhà này đã được lưu trữ.",
    );
    expect(
      translate("Tenancy could not be found. It may have been removed.", "vi"),
    ).toBe("Không tìm thấy hợp đồng thuê. Có thể đã bị xoá.");
    expect(
      translate(
        "Photo upload failed. Choose at least one photo. Uploaded files were retained but were not attached; please retry your selection.",
        "vi",
      ),
    ).toBe(
      "Tải ảnh thất bại. Hãy chọn ít nhất một ảnh. Các ảnh đã tải được giữ lại nhưng chưa được gắn vào; hãy chọn lại ảnh.",
    );
    expect(
      translate(
        "A check-out inspection already exists for this tenancy. Historical inspections cannot be overwritten.",
        "vi",
      ),
    ).toBe(
      "Hợp đồng này đã có biên bản trả nhà. Không thể ghi đè biên bản cũ.",
    );
  });

  it("fills values and keeps English and unknown text unchanged", () => {
    expect(translate("Hello, {name}.", "vi", { name: "Lan" })).toBe(
      "Xin chào, Lan.",
    );
    expect(translate("Hello, {name}.", "en", { name: "Lan" })).toBe(
      "Hello, Lan.",
    );
    expect(translate("Add property", "en")).toBe("Add property");
    expect(translate("Maple House", "vi")).toBe("Maple House");
  });

  it("keeps stored values in English when they are shown translated", () => {
    // Option values are submitted to Firestore, so only their labels change.
    for (const file of files("src/components")) {
      const source = readFileSync(file, "utf8");
      expect(source).not.toMatch(/<option key=\{(\w+)\}>\{t\(\1\)\}/);
    }
  });
});
