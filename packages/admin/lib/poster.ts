export const POSTER_MAX_BYTES = 5 * 1024 * 1024;

const POSTER_EXTENSIONS = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
} as const;

export type PosterContentType = keyof typeof POSTER_EXTENSIONS;

export const POSTER_ACCEPT = Object.keys(POSTER_EXTENSIONS).join(",");

export function posterExtension(contentType: string) {
  if (contentType in POSTER_EXTENSIONS) {
    return POSTER_EXTENSIONS[contentType as PosterContentType];
  }
  return null;
}

export function posterFileError(file: { type: string; size: number }) {
  if (!posterExtension(file.type)) {
    return "Poster must be a JPEG, PNG, or WebP image.";
  }
  if (!Number.isSafeInteger(file.size) || file.size <= 0 || file.size > POSTER_MAX_BYTES) {
    return "Poster must be 5 MB or smaller.";
  }
  return null;
}
