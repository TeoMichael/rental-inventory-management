"use client";

import { useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { useWorkspace } from "@/components/workspace-provider";
import {
  Badge,
  Button,
  EmptyState,
  ErrorMessage,
  Field,
  Modal,
} from "@/components/ui";
import { conditionTone, formatDate } from "@/lib/format";
import type { InspectionItem } from "@/lib/types";
import { PhotoStrip } from "./photo-strip";
import { useInspectionItems } from "./use-inspection-items";
import { useI18n } from "@/lib/i18n";

export function Comparison({
  tenancyId: initialTenancyId,
  onClose,
}: {
  tenancyId: string;
  onClose: () => void;
}) {
  const { t } = useI18n();
  const { profile, data } = useWorkspace();
  const [tenancyId, setTenancyId] = useState(initialTenancyId);
  const [onlyChanged, setOnlyChanged] = useState(false);
  const [chosenIn, setChosenIn] = useState("");
  const [chosenOut, setChosenOut] = useState("");
  const tenancies = data.tenancies.filter(
    (tenancy) =>
      profile.role === "landlord" ||
      tenancy.tenantEmail === profile.email.toLowerCase(),
  );
  const inspections = data.inspections
    .filter((inspection) => inspection.tenancyId === tenancyId)
    .sort((a, b) => b.inspectedAt.localeCompare(a.inspectedAt));
  const checkIns = inspections.filter(
    (inspection) => inspection.type === "check-in",
  );
  const checkOuts = inspections.filter(
    (inspection) => inspection.type === "check-out",
  );
  const checkIn =
    checkIns.find((inspection) => inspection.id === chosenIn) ?? checkIns[0];
  const checkOut =
    checkOuts.find((inspection) => inspection.id === chosenOut) ?? checkOuts[0];
  // Only load snapshots once both handovers exist and can be compared.
  const snapshots = useInspectionItems(
    checkIn && checkOut ? [checkIn.id, checkOut.id] : [],
  );
  const before = snapshots.items.filter(
    (item) => item.inspectionId === checkIn?.id,
  );
  const after = snapshots.items.filter(
    (item) => item.inspectionId === checkOut?.id,
  );
  const ids = Array.from(
    new Set([
      ...before.map((item) => item.itemId),
      ...after.map((item) => item.itemId),
    ]),
  );
  const pairs = ids
    .map((id) => ({
      id,
      left: before.find((item) => item.itemId === id),
      right: after.find((item) => item.itemId === id),
    }))
    .map((pair) => ({
      ...pair,
      changed:
        !pair.left ||
        !pair.right ||
        pair.left.condition !== pair.right.condition ||
        pair.left.quantity !== pair.right.quantity,
    }));
  return (
    <Modal title={t("Compare handovers")} onClose={onClose}>
      <Field label={t("Tenancy")}>
        <select
          className="input"
          value={tenancyId}
          onChange={(event) => {
            setTenancyId(event.target.value);
            setChosenIn("");
            setChosenOut("");
          }}
        >
          {tenancies.map((tenancy) => (
            <option key={tenancy.id} value={tenancy.id}>
              {tenancy.tenantName} ·{" "}
              {data.properties.find(
                (property) => property.id === tenancy.propertyId,
              )?.name ?? t("Previous property")}{" "}
              · {formatDate(tenancy.startDate)}
            </option>
          ))}
        </select>
      </Field>
      {!checkIn || !checkOut ? (
        <div className="py-8">
          <EmptyState
            icon={ArrowLeftRight}
            title={t("Both handovers are needed")}
            description={t(
              "Record a check-in and a check-out for this tenancy to compare conditions and photos.",
            )}
          />
        </div>
      ) : (
        <>
          <div className="form-grid mt-4">
            <Field label={t("Check-in record")}>
              <select
                className="input"
                value={checkIn.id}
                onChange={(event) => setChosenIn(event.target.value)}
              >
                {checkIns.map((inspection) => (
                  <option value={inspection.id} key={inspection.id}>
                    {formatDate(inspection.inspectedAt)} ·{" "}
                    {inspection.itemCount} {t("items ·")}{" "}
                    {inspection.id.slice(-6)}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={t("Check-out record")}>
              <select
                className="input"
                value={checkOut.id}
                onChange={(event) => setChosenOut(event.target.value)}
              >
                {checkOuts.map((inspection) => (
                  <option value={inspection.id} key={inspection.id}>
                    {formatDate(inspection.inspectedAt)} ·{" "}
                    {inspection.itemCount} {t("items ·")}{" "}
                    {inspection.id.slice(-6)}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <ErrorMessage message={snapshots.error} />
          {snapshots.error && (
            <Button variant="secondary" onClick={snapshots.retry}>
              {t("Retry loading items")}
            </Button>
          )}
          {snapshots.loading && (
            <p className="text-muted text-sm mt-4" role="status">
              {t("Loading recorded items…")}
            </p>
          )}
          <div className="flex flex-wrap gap-3 justify-between items-center my-5">
            <Badge
              tone={pairs.some((pair) => pair.changed) ? "amber" : "green"}
            >
              {pairs.filter((pair) => pair.changed).length} {t("of")}{" "}
              {pairs.length} {t("items changed")}
            </Badge>
            <label className="flex gap-2 items-center text-sm">
              <input
                type="checkbox"
                checked={onlyChanged}
                onChange={(event) => setOnlyChanged(event.target.checked)}
              />{" "}
              {t("Show changes only")}
            </label>
          </div>
          <div className="space-y-5">
            {pairs
              .filter((pair) => !onlyChanged || pair.changed)
              .map((pair) => (
                <article
                  key={pair.id}
                  className={`rounded-xl border p-4 ${pair.changed ? "border-amber-300 bg-amber-50/40" : "border-slate-200"}`}
                >
                  <div className="flex justify-between gap-3 mb-4">
                    <div>
                      <h3 className="font-semibold">
                        {pair.left?.itemName ?? pair.right?.itemName}
                      </h3>
                      <p className="text-muted text-sm">
                        {pair.left?.roomName ?? pair.right?.roomName}
                      </p>
                    </div>
                    {pair.changed && <Badge tone="amber">{t("Changed")}</Badge>}
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <ComparisonSide title={t("Check-in")} item={pair.left} />
                    <ComparisonSide title={t("Check-out")} item={pair.right} />
                  </div>
                </article>
              ))}
          </div>
          {onlyChanged && !pairs.some((pair) => pair.changed) && (
            <p className="text-muted text-center py-8">
              {t("All recorded conditions and quantities match.")}
            </p>
          )}
        </>
      )}
      <div className="form-actions">
        <Button variant="secondary" onClick={onClose}>
          {t("Close")}
        </Button>
      </div>
    </Modal>
  );
}

function ComparisonSide({
  title,
  item,
}: {
  title: string;
  item?: InspectionItem;
}) {
  const { t } = useI18n();
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">
        {title}
      </p>
      {item ? (
        <>
          <div className="flex gap-2 items-center mb-3">
            <Badge tone={conditionTone(item.condition)}>
              {t(item.condition)}
            </Badge>
            <span className="text-muted text-sm">
              {t("Qty")} {item.quantity}
            </span>
          </div>
          <PhotoStrip photos={item.photos} />
          <p className="text-sm whitespace-pre-wrap mt-3">
            {item.notes || t("No additional notes.")}
          </p>
        </>
      ) : (
        <p className="text-muted text-sm">
          {t("Item not recorded in this inspection.")}
        </p>
      )}
    </div>
  );
}
