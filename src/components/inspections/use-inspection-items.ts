"use client";

import { useEffect, useState } from "react";
import { useWorkspace } from "@/components/workspace-provider";
import { friendlyError } from "@/lib/format";
import { loadInspectionItems } from "@/lib/inspection-items";
import type { InspectionItem } from "@/lib/types";

type Loaded = {
  key: string;
  items: InspectionItem[];
  error: string | null;
};

/** Item snapshots for the given inspections, loaded when a view needs them. */
export function useInspectionItems(inspectionIds: (string | undefined)[]) {
  const { profile } = useWorkspace();
  const ids = [...new Set(inspectionIds.filter((id): id is string => !!id))];
  const key = ids.sort().join("|");
  const [attempt, setAttempt] = useState(0);
  const [loaded, setLoaded] = useState<Loaded>({
    key: "",
    items: [],
    error: null,
  });
  const requestKey = `${key}#${attempt}`;
  useEffect(() => {
    let active = true;
    const list = key ? key.split("|") : [];
    Promise.all(list.map((id) => loadInspectionItems(profile, id))).then(
      (groups) => {
        if (active)
          setLoaded({ key: requestKey, items: groups.flat(), error: null });
      },
      (cause) => {
        if (active)
          setLoaded({
            key: requestKey,
            items: [],
            error: friendlyError(cause),
          });
      },
    );
    return () => {
      active = false;
    };
  }, [profile, key, requestKey]);
  const current = loaded.key === requestKey;
  return {
    items: current ? loaded.items : [],
    loading: !current,
    error: current ? loaded.error : null,
    retry: () => setAttempt((value) => value + 1),
  };
}
