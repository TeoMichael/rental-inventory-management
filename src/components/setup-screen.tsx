import { BrandMark } from "@/components/brand-mark";
import { ArrowUpRight, House, ShieldCheck, Terminal } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { LanguageSwitcher } from "./language-switcher";
export function SetupScreen() {
  const { t } = useI18n();
  return (
    <main className="setup-screen">
      <div className="setup-brand">
        <BrandMark size={28} /> keyline<span>{t("RENTAL INVENTORY")}</span>
        <LanguageSwitcher className="ml-auto" />
      </div>
      <div className="setup-grid">
        <section>
          <p className="eyebrow">{t("A PLACE FOR EVERY DETAIL")}</p>
          <h1>
            {t("Every item.")}
            <br />
            {t("Every handover.")}
            <br />
            <em>{t("All accounted for.")}</em>
          </h1>
          <p className="setup-intro">
            {t(
              "A clear, photographic record of your rental property. From the first set of keys to the final walkthrough.",
            )}
          </p>
          <div className="setup-feature">
            <House size={20} /> {t("Properties, rooms & inventory")}
          </div>
          <div className="setup-feature">
            <ShieldCheck size={20} />{" "}
            {t("Private records & preserved inspections")}
          </div>
        </section>
        <section className="setup-card">
          <div className="empty-icon">
            <Terminal />
          </div>
          <p className="eyebrow">{t("WORKSPACE SETUP")}</p>
          <h2>{t("Connect your Firebase project")}</h2>
          <p>
            {t(
              "Your app is ready for configuration. Add your project settings to enable secure accounts, inventory, and photo storage.",
            )}
          </p>
          <ol className="setup-steps">
            <li>
              <strong>{t("Create a Firebase web app")}</strong>
              <span>
                {t(
                  "Enable Email/Password Authentication and Firestore on Spark.",
                )}
              </span>
            </li>
            <li>
              <strong>{t("Copy .env.example to .env.local")}</strong>
              <span>
                {t(
                  "Fill in public Firebase web settings. Keep ImageKit runtime settings in .dev.vars as described in the deployment guide.",
                )}
              </span>
            </li>
            <li>
              <strong>{t("Deploy the security rules")}</strong>
              <span>
                {t(
                  "Follow docs/firebase-setup.md, then restart the development server.",
                )}
              </span>
            </li>
          </ol>
          <p className="setup-footnote">
            {t(
              "Prefer a local test? The documented Firebase Emulator Suite works without a live project.",
            )}{" "}
            <ArrowUpRight size={15} />
          </p>
        </section>
      </div>
      <footer>
        KEYLINE <span>{t("Less uncertainty. Better handovers.")}</span>
      </footer>
    </main>
  );
}
