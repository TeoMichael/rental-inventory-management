"use client";
import { LANGUAGES, useI18n } from "@/lib/i18n";

/** Compact English / Tiếng Việt toggle. The choice is saved in this browser. */
export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { language, setLanguage, t } = useI18n();
  return (
    <div
      className={`language-switch ${className}`}
      role="group"
      aria-label={t("Interface language")}
    >
      {LANGUAGES.map((option) => (
        <button
          key={option.value}
          type="button"
          lang={option.value}
          title={option.label}
          aria-pressed={language === option.value}
          onClick={() => setLanguage(option.value)}
        >
          {option.value.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
