/** Public bucket that holds every photo uploaded from the panel. */
export const MEDIA_BUCKET = "media";

/** Path inside the bucket when the URL is one of our uploads; null for files in /public or external URLs. */
export function bucketPath(url: string | null | undefined) {
  if (!url) return null;
  const marker = `/storage/v1/object/public/${MEDIA_BUCKET}/`;
  const i = url.indexOf(marker);
  return i === -1 ? null : decodeURIComponent(url.slice(i + marker.length));
}

/** Uploads that were in `before` and are no longer in `after`: safe to delete from the bucket. */
export function removedUploads(before: (string | null | undefined)[], after: (string | null | undefined)[]) {
  const kept = new Set(after.filter(Boolean));
  return before
    .filter((url) => url && !kept.has(url))
    .map(bucketPath)
    .filter((path): path is string => Boolean(path));
}
