import { collection, getDocs, query, where } from "firebase/firestore";
import { getFirebase } from "./firebase";
import { requireSession } from "./repository-core";
import type { InspectionItem, Profile } from "./types";
import { normalizeEmail } from "./validation";

// Snapshot rows are immutable (rules grant create only), so a loaded
// inspection never needs to be fetched again during this session.
const cache = new Map<string, Promise<InspectionItem[]>>();

/** Test helper: forget every loaded inspection. */
export function clearInspectionItemCache(): void {
  cache.clear();
}

/**
 * Load the item snapshots of one inspection on demand, instead of keeping every
 * historical snapshot in the live workspace. The owner or tenant filter lets
 * Firestore rules prove the query is allowed.
 */
export function loadInspectionItems(
  profile: Profile,
  inspectionId: string,
): Promise<InspectionItem[]> {
  requireSession(profile);
  const key = `${profile.id}:${inspectionId}`;
  const cached = cache.get(key);
  if (cached) return cached;
  const { db } = getFirebase();
  const access =
    profile.role === "landlord"
      ? where("ownerId", "==", profile.id)
      : where("tenantEmail", "==", normalizeEmail(profile.email));
  const pending = getDocs(
    query(
      collection(db, "inspectionItems"),
      access,
      where("inspectionId", "==", inspectionId),
    ),
  ).then((snapshot) =>
    snapshot.docs.map(
      (entry) => ({ ...entry.data(), id: entry.id }) as InspectionItem,
    ),
  );
  cache.set(key, pending);
  // A failed load must be retried, not cached.
  pending.catch(() => cache.delete(key));
  return pending;
}
