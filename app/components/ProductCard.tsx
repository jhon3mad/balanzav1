import { CldImage } from "next-cloudinary";
import { CATEGORIAS, SITIO, type Producto } from "@/data/productos";

export function ProductCard({ producto }: { producto: Producto }) {
  const waMessage = encodeURIComponent(`Hola, me interesa la ${producto.nombre}`);
  const waUrl = `https://wa.me/${SITIO.whatsapp}?text=${waMessage}`;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
      <div className="relative aspect-square bg-gray-100">
        {producto.publicId ? (
          <CldImage
            src={producto.publicId}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            alt={producto.nombre}
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-gray-300">
            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs font-medium text-blue-600 uppercase tracking-wide">
          {CATEGORIAS[producto.categoria]}
        </span>
        <h3 className="text-gray-900 font-semibold mt-1 text-sm leading-snug">
          {producto.nombre}
        </h3>
        <p className="text-gray-500 text-xs mt-1 line-clamp-2 flex-1">
          {producto.descripcion}
        </p>
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-50">
          <span className="text-gray-900 font-bold text-lg">
            S/ {producto.precio.toLocaleString()}
          </span>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-400 text-white text-xs font-semibold px-3 py-1.5 rounded-full transition-colors"
          >
            Consultar
          </a>
        </div>
      </div>
    </div>
  );
}
