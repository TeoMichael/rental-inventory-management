"use client";
import { useI18n } from "@/lib/i18n";
export default function ErrorPage({ reset }: { reset: () => void }) {
  const { t } = useI18n();
  return (
    <main className="center-screen">
      <div className="card">
        <h1>{t("Something interrupted your workspace.")}</h1>
        <p>{t("Please try again. Your saved records remain in Firebase.")}</p>
        <button className="button primary" onClick={reset}>
          {t("Try again")}
        </button>
      </div>
    </main>
  );
}
