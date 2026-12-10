/* eslint-disable @next/next/no-img-element */
import type { Photo } from "@/lib/types";
import { useI18n } from "@/lib/i18n";

export function PhotoStrip({ photos }: { photos: Photo[] }) {
  const { t } = useI18n();
  if (!photos.length)
    return <p className="text-muted text-xs">{t("No photos recorded")}</p>;
  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {photos.map((photo) => (
        <a
          key={photo.id}
          href={photo.url}
          target="_blank"
          rel="noreferrer"
          className="shrink-0"
          aria-label={t("Open photo: {name}", { name: photo.name })}
        >
          <img
            src={photo.url}
            alt={photo.name}
            className="h-24 w-28 object-cover rounded-lg border border-slate-200"
            loading="lazy"
          />
        </a>
      ))}
    </div>
  );
}
