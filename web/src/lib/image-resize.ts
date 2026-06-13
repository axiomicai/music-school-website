// Client-side image downscaling + WebP encoding, run before upload so large
// originals never hit the network or Storage. Keeps the site fast without the
// owners having to format images themselves.

const MAX_EDGE = 1600;
const QUALITY = 0.82;

export interface ResizedImage {
  blob: Blob;
  width: number;
  height: number;
  ext: string;
}

/**
 * Downscale an image File so its longest edge is <= MAX_EDGE, re-encode as WebP
 * (falling back to JPEG when WebP is unsupported). Returns the optimized blob.
 */
export async function resizeImage(file: File): Promise<ResizedImage> {
  const bitmap = await createImageBitmap(file);
  const { width: ow, height: oh } = bitmap;

  const scale = Math.min(1, MAX_EDGE / Math.max(ow, oh));
  const width = Math.round(ow * scale);
  const height = Math.round(oh * scale);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    throw new Error("Canvas 2D context unavailable");
  }
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const webpBlob = await toBlob(canvas, "image/webp", QUALITY);
  if (webpBlob && webpBlob.type === "image/webp") {
    return { blob: webpBlob, width, height, ext: "webp" };
  }

  const jpegBlob = await toBlob(canvas, "image/jpeg", QUALITY);
  if (!jpegBlob) throw new Error("Image encoding failed");
  return { blob: jpegBlob, width, height, ext: "jpg" };
}

function toBlob(
  canvas: HTMLCanvasElement,
  type: string,
  quality: number
): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
}
