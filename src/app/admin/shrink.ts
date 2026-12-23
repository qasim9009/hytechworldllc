/**
 * Makes a photo as small as the website needs: `side` is the most pixels it gets either way. What
 * a phone hides in a photo, such as the place where it was taken, stays behind.
 */
export async function shrink(file: File, side: number): Promise<Blob> {
  const image = new Image();
  image.src = URL.createObjectURL(file);

  try {
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = () => reject(new Error("This file isn’t a photo the browser can open."));
    });

    const scale = Math.min(1, side / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(image.naturalWidth * scale);
    canvas.height = Math.round(image.naturalHeight * scale);

    const pen = canvas.getContext("2d")!;
    // A JPEG can't be see-through, and would turn black there.
    pen.fillStyle = "#fff";
    pen.fillRect(0, 0, canvas.width, canvas.height);
    pen.imageSmoothingQuality = "high";
    pen.drawImage(image, 0, 0, canvas.width, canvas.height);

    // The server takes 1 MB at a time.
    for (const quality of [0.82, 0.6, 0.35]) {
      const photo = await new Promise<Blob | null>((done) => {
        canvas.toBlob(done, "image/jpeg", quality);
      });
      if (photo && photo.size < 900_000) return photo;
    }
    throw new Error("This photo can’t be made small enough.");
  } finally {
    URL.revokeObjectURL(image.src);
  }
}
