import { MAX_PHOTO_BYTES, PHOTO_TYPES } from "./validation";

/** Longest edge kept after resizing. Enough to read damage detail on any screen. */
export const MAX_PHOTO_EDGE = 1600;
/** Phone photos can exceed the 8 MB upload limit before they are resized. */
export const MAX_SOURCE_PHOTO_BYTES = 40 * 1024 * 1024;
const QUALITY = 0.82;

function canvasBlob(
  canvas: HTMLCanvasElement,
  type: string,
): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, type, QUALITY));
}

function renamed(name: string, type: string): string {
  const extension = type === "image/webp" ? "webp" : "jpg";
  const stem = name.replace(/\.[^./\\]{1,8}$/, "") || "photo";
  return `${stem}.${extension}`.slice(-255);
}

/**
 * Resize and re-encode a photo in the browser before upload. Re-encoding through
 * a canvas also drops EXIF metadata such as GPS location. When the browser cannot
 * decode or encode the image, the original file is returned unchanged and the
 * normal size/type validation decides whether it can be uploaded.
 */
export async function compressPhoto(file: File): Promise<File> {
  if (
    typeof document === "undefined" ||
    typeof createImageBitmap !== "function"
  )
    return file;
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    return file;
  }
  try {
    const scale = Math.min(
      1,
      MAX_PHOTO_EDGE / Math.max(bitmap.width, bitmap.height),
    );
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) return file;
    // Transparent PNG areas become white instead of black in the JPEG fallback.
    context.fillStyle = "#fff";
    context.fillRect(0, 0, width, height);
    context.drawImage(bitmap, 0, 0, width, height);
    let blob = await canvasBlob(canvas, "image/webp");
    // Browsers without WebP encoding return PNG instead; use JPEG there.
    if (blob?.type !== "image/webp")
      blob = await canvasBlob(canvas, "image/jpeg");
    if (
      !blob ||
      !PHOTO_TYPES.includes(blob.type) ||
      blob.size <= 0 ||
      blob.size > MAX_PHOTO_BYTES
    )
      return file;
    return new File([blob], renamed(file.name, blob.type), {
      type: blob.type,
      lastModified: file.lastModified,
    });
  } catch {
    return file;
  } finally {
    bitmap.close();
  }
}

/** Check the selection before decoding, then compress each photo in order. */
export async function preparePhotos(files: File[]): Promise<File[]> {
  for (const file of files) {
    if (!PHOTO_TYPES.includes(file.type))
      throw new Error("Photos must be JPEG, PNG, or WebP images.");
    if (file.size > MAX_SOURCE_PHOTO_BYTES)
      throw new Error(
        "Each photo must be no larger than 40 MB before resizing.",
      );
  }
  const prepared: File[] = [];
  for (const file of files) prepared.push(await compressPhoto(file));
  return prepared;
}
