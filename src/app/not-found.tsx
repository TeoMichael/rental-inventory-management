"use client";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
export default function NotFound() {
  const { t } = useI18n();
  return (
    <main className="center-screen">
      <div className="card">
        <p className="eyebrow">{t("404 · Page not found")}</p>
        <h1>{t("This door doesn’t open.")}</h1>
        <p>{t("The page may have moved or the address is incorrect.")}</p>
        <Link className="button primary" href="/dashboard">
          {t("Back to workspace")}
        </Link>
      </div>
    </main>
  );
}
