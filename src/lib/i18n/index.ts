import { useCallback, useEffect, useSyncExternalStore } from "react";
import { vi, viPatterns } from "./vi";

export type Language = "en" | "vi";
export const LANGUAGES: { value: Language; label: string }[] = [
  { value: "en", label: "English" },
  { value: "vi", label: "Tiếng Việt" },
];
type Variables = Record<string, string | number>;

const STORAGE_KEY = "keyline-language";
const listeners = new Set<() => void>();
let current: Language | null = null;

function stored(): Language {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    if (value === "en" || value === "vi") return value;
  } catch {
    // Private browsing can block storage; fall back to the browser language.
  }
  return window.navigator.language?.toLowerCase().startsWith("vi")
    ? "vi"
    : "en";
}

/** The chosen interface language. Server rendering always uses English. */
export function currentLanguage(): Language {
  if (typeof window === "undefined") return "en";
  current ??= stored();
  return current;
}

export function setLanguage(language: Language): void {
  current = language;
  try {
    window.localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // The choice still applies until the page is reloaded.
  }
  document.documentElement.lang = language;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function fill(text: string, variables?: Variables): string {
  if (!variables) return text;
  return text.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in variables ? String(variables[name]) : match,
  );
}

/**
 * Translate an English interface string. English text is the key, so a missing
 * translation falls back to readable English. Messages that embed values (such
 * as validation errors from the data layer) are matched by pattern.
 */
export function translate(
  text: string,
  language: Language = currentLanguage(),
  variables?: Variables,
): string {
  if (language === "en" || !text) return fill(text, variables);
  const exact = vi[text];
  if (exact !== undefined) return fill(exact, variables);
  for (const [pattern, render] of viPatterns) {
    const match = pattern.exec(text);
    if (match) return render(match, (inner) => translate(inner, language));
  }
  return fill(text, variables);
}

export function useI18n() {
  const language = useSyncExternalStore(
    subscribe,
    currentLanguage,
    () => "en" as Language,
  );
  useEffect(() => {
    // Keep the page language in step for screen readers and browser translation.
    document.documentElement.lang = language;
  }, [language]);
  const t = useCallback(
    (text: string, variables?: Variables) =>
      translate(text, language, variables),
    [language],
  );
  return { language, setLanguage, t };
}
