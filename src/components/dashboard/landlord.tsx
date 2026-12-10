"use client";

import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  CircleAlert,
  ClipboardCheck,
  Clock3,
  Package,
  Plus,
  Users,
  Wrench,
} from "lucide-react";
import { useWorkspace } from "@/components/workspace-provider";
import { Badge, EmptyState, PageHeading } from "@/components/ui";
import { formatDate } from "@/lib/format";
import { Stat, ActivityList } from "./shared";
import { recentActivity } from "./activity";
import { useI18n } from "@/lib/i18n";

export function LandlordDashboard() {
  const { t } = useI18n();
  const { profile, data, loading } = useWorkspace();
  const properties = data.properties.filter((property) => !property.archived);
  const propertyIds = new Set(properties.map((property) => property.id));
  const items = data.items.filter(
    (item) => !item.archived && propertyIds.has(item.propertyId),
  );
  const activeTenancies = data.tenancies.filter(
    (tenancy) =>
      !tenancy.archived &&
      tenancy.status === "Active" &&
      propertyIds.has(tenancy.propertyId),
  );
  const activeTenants = new Set(
    activeTenancies.map((tenancy) => tenancy.tenantEmail.toLowerCase()),
  ).size;
  const damagedUnits = items
    .filter(
      (item) => item.condition === "Damaged" || item.condition === "Broken",
    )
    .reduce((sum, item) => sum + item.quantity, 0);
  const reports = data.damageReports
    .filter((report) => !report.archived && report.status !== "Resolved")
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  const pending = data.inspections
    .filter(
      (inspection) => inspection.type === "check-in" && !inspection.confirmed,
    )
    .sort((a, b) => a.inspectedAt.localeCompare(b.inspectedAt));
  const activity = recentActivity(data, t);
  const propertyName = (id: string) =>
    data.properties.find((property) => property.id === id)?.name ??
    t("Previous property");

  return (
    <>
      <PageHeading
        eyebrow={t("YOUR WORKSPACE AT A GLANCE")}
        title={t("Hello, {name}.", { name: profile.name.trim().split(" ")[0] })}
        description={t(
          "A clear picture of your properties, tenants, and handovers.",
        )}
        action={
          <Link className="button primary" href="/properties">
            <Plus size={17} /> {t("Manage properties")}
          </Link>
        }
      />
      <div className="dashboard-banner">
        <div>
          <span className="banner-tag">{t("EVERY DETAIL, IN ITS PLACE")}</span>
          <h2>
            {t("Good handovers start")}
            <br />
            {t("with a clear record.")}
          </h2>
          <p>
            {loading
              ? t("Your property records are loading.")
              : `${t(reports.length === 1 ? "{count} open report" : "{count} open reports", { count: reports.length })} · ${t(pending.length === 1 ? "{count} check-in confirmation pending" : "{count} check-in confirmations pending", { count: pending.length })}`}
          </p>
          <Link href="/inspections">
            {t("View handovers")} <ArrowRight size={17} />
          </Link>
        </div>
        <div className="banner-house" aria-hidden="true">
          <Building2 size={110} strokeWidth={0.8} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-7 lg:grid-cols-3 xl:grid-cols-5">
        <Stat
          title={t("Properties")}
          value={properties.length}
          detail={t("Current rental properties")}
          icon={Building2}
          loading={loading}
          href="/properties"
        />
        <Stat
          title={t("Inventory units")}
          value={items.reduce((sum, item) => sum + item.quantity, 0)}
          detail={t("{count} inventory records", { count: items.length })}
          icon={Package}
          loading={loading}
          href="/inventory"
        />
        <Stat
          title={t("Active tenants")}
          value={activeTenants}
          detail={t("Distinct tenant email addresses")}
          icon={Users}
          loading={loading}
          href="/tenancies"
        />
        <Stat
          title={t("Damaged units")}
          value={damagedUnits}
          detail={t("Damaged or broken condition")}
          icon={CircleAlert}
          loading={loading}
          href="/inventory"
        />
        <Stat
          title={t("Open reports")}
          value={reports.length}
          detail={t("Awaiting a resolution")}
          icon={Wrench}
          loading={loading}
          href="/damage"
        />
      </div>
      <div className="dashboard-columns mb-7">
        <section className="card">
          <div className="section-heading">
            <div>
              <h2>{t("Needs attention")}</h2>
              <p className="text-muted">
                {t("The next steps for a smoother tenancy.")}
              </p>
            </div>
            <Badge tone={reports.length + pending.length ? "amber" : "green"}>
              {loading
                ? t("Loading")
                : reports.length + pending.length
                  ? t("{count} pending", {
                      count: reports.length + pending.length,
                    })
                  : t("Up to date")}
            </Badge>
          </div>
          {loading ? (
            <p className="text-muted py-5 text-sm">
              {t("Loading outstanding actions…")}
            </p>
          ) : !reports.length && !pending.length ? (
            <div className="rounded-xl bg-[var(--success-soft)] p-5 text-center">
              <CheckCircle2
                className="mx-auto text-[var(--success)] mb-3"
                size={28}
              />
              <h3 className="font-semibold text-sm">
                {t("Everything is up to date")}
              </h3>
              <p className="text-muted text-xs mt-2">
                {t("No open damage reports or unconfirmed check-ins.")}
              </p>
            </div>
          ) : (
            <>
              {reports.slice(0, 3).map((report) => (
                <Link href="/damage" key={report.id} className="activity-row">
                  <span className="rounded-lg bg-[var(--warning-soft)] p-2 text-[var(--warning)] shrink-0">
                    <Wrench size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <strong className="block truncate">
                      {report.itemName}
                    </strong>
                    <p className="truncate">
                      {propertyName(report.propertyId)} {t("· Reported")}{" "}
                      {formatDate(report.createdAt)}
                    </p>
                  </div>
                  <Badge
                    tone={
                      report.status === "Reported"
                        ? "red"
                        : report.status === "Checking"
                          ? "amber"
                          : "blue"
                    }
                  >
                    {t(report.status)}
                  </Badge>
                </Link>
              ))}
              {pending.slice(0, 3).map((inspection) => (
                <Link
                  href="/inspections"
                  key={inspection.id}
                  className="activity-row"
                >
                  <span className="rounded-lg bg-[var(--accent-soft)] p-2 text-[var(--accent)] shrink-0">
                    <ClipboardCheck size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <strong className="block truncate">
                      {t("Check-in awaiting confirmation")}
                    </strong>
                    <p className="truncate">
                      {propertyName(inspection.propertyId)} ·{" "}
                      {data.tenancies.find(
                        (tenancy) => tenancy.id === inspection.tenancyId,
                      )?.tenantName ?? inspection.tenantEmail}
                    </p>
                  </div>
                  <ArrowRight
                    size={16}
                    className="text-[var(--subtle)] shrink-0"
                  />
                </Link>
              ))}
              {(reports.length > 3 || pending.length > 3) && (
                <p className="text-muted text-xs mt-4">
                  {t(
                    "Showing the oldest outstanding records. Open damage reports or inspections to see all.",
                  )}
                </p>
              )}
            </>
          )}
          <div className="flex flex-wrap gap-4 mt-5">
            <Link className="text-link" href="/damage">
              {t("Manage reports")} <ArrowRight size={14} />
            </Link>
            <Link className="text-link" href="/inspections">
              {t("View inspections")} <ArrowRight size={14} />
            </Link>
          </div>
        </section>
        <section className="card">
          <div className="section-heading">
            <div>
              <h2>{t("Recent activity")}</h2>
              <p className="text-muted">
                {t("Latest changes to your saved records.")}
              </p>
            </div>
            <Clock3 size={19} className="text-[var(--subtle)]" />
          </div>
          <ActivityList entries={activity} loading={loading} />
        </section>
      </div>
      <div className="section-heading">
        <div>
          <h2>{t("Your properties")}</h2>
          <p className="text-muted">
            {t("Inventory and tenancy coverage, in one place.")}
          </p>
        </div>
        <Link className="text-link" href="/properties">
          {t("View all")} <ArrowRight size={16} />
        </Link>
      </div>
      <section className="card">
        {properties.length ? (
          <div className="dashboard-property-list">
            {properties.slice(0, 5).map((property) => {
              const units = items
                .filter((item) => item.propertyId === property.id)
                .reduce((sum, item) => sum + item.quantity, 0);
              const tenants = new Set(
                activeTenancies
                  .filter((tenancy) => tenancy.propertyId === property.id)
                  .map((tenancy) => tenancy.tenantEmail.toLowerCase()),
              ).size;
              return (
                <Link
                  href={`/properties/detail?id=${encodeURIComponent(property.id)}`}
                  key={property.id}
                >
                  <span className="room-icon shrink-0">
                    <Building2 size={22} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <strong className="block truncate">{property.name}</strong>
                    <small className="truncate">
                      {property.address || property.propertyType} ·{" "}
                      {t(
                        units === 1
                          ? "{count} inventory unit"
                          : "{count} inventory units",
                        { count: units },
                      )}
                    </small>
                  </div>
                  <span className="hidden sm:inline">
                    <Badge tone={tenants ? "green" : "neutral"}>
                      {tenants
                        ? t(
                            tenants === 1
                              ? "{count} active tenant"
                              : "{count} active tenants",
                            { count: tenants },
                          )
                        : t("No active tenancy")}
                    </Badge>
                  </span>
                  <ArrowRight size={18} />
                </Link>
              );
            })}
          </div>
        ) : (
          !loading && (
            <EmptyState
              icon={Building2}
              title={t("Let’s get your first property ready")}
              description={t(
                "Add a property, create its rooms, and record the items that make it a home.",
              )}
              action={
                <Link className="button primary" href="/properties">
                  {t("Add your first property")} <ArrowRight size={16} />
                </Link>
              }
            />
          )
        )}
      </section>
    </>
  );
}
