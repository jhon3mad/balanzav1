export interface CloudinaryImage {
  publicId: string;
  width: number;
  height: number;
}

export async function getProductImages(): Promise<CloudinaryImage[]> {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    console.error("[Cloudinary] Faltan variables de entorno en .env");
    return [];
  }

  const credentials = Buffer.from(`${apiKey}:${apiSecret}`).toString("base64");
  const headers = { Authorization: `Basic ${credentials}` };

  // Intento 1: carpetas clásicas (public_id incluye la carpeta, ej: balanzasv1/balancita1_xxx)
  try {
    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/resources/image/upload?prefix=balanzasv1%2F&max_results=20`,
      { headers, cache: "no-store" }
    );
    const data = await res.json();

    if (data.resources?.length > 0) {
      console.log(
        `[Cloudinary] Carpeta clásica ✓ — ${data.resources.length} imágenes encontradas`
      );
      console.log(
        "[Cloudinary] public_ids:",
        data.resources.map((r: { public_id: string }) => r.public_id)
      );
      return sortAndMap(data.resources);
    }
    console.log("[Cloudinary] Carpeta clásica: sin resultados, probando modo dinámico...");
  } catch (err) {
    console.error("[Cloudinary] Error en modo carpeta clásica:", err);
  }

  // Intento 2: carpetas dinámicas/asset_folder (public_id NO incluye la carpeta)
  try {
    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/resources/by_asset_folder?asset_folder=balanzasv1&max_results=20`,
      { headers, cache: "no-store" }
    );
    const data = await res.json();

    if (data.resources?.length > 0) {
      console.log(
        `[Cloudinary] Carpeta dinámica ✓ — ${data.resources.length} imágenes encontradas`
      );
      console.log(
        "[Cloudinary] public_ids:",
        data.resources.map((r: { public_id: string }) => r.public_id)
      );
      return sortAndMap(data.resources);
    }
    console.log("[Cloudinary] Carpeta dinámica: sin resultados tampoco.");
  } catch (err) {
    console.error("[Cloudinary] Error en modo carpeta dinámica:", err);
  }

  console.error(
    "[Cloudinary] No se encontraron imágenes en la carpeta 'balanzasv1'. " +
    "Verifica que las imágenes estén en esa carpeta y que las credenciales sean correctas."
  );
  return [];
}

function sortAndMap(
  resources: { public_id: string; width: number; height: number }[]
): CloudinaryImage[] {
  return resources
    .sort((a, b) => a.public_id.localeCompare(b.public_id))
    .map((r) => ({
      publicId: r.public_id,
      width: r.width,
      height: r.height,
    }));
}
