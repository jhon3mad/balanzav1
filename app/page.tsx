import { getProductImages } from "@/lib/cloudinary";
import { productosData, SITIO, type Producto } from "@/data/productos";
import { Header } from "./components/Header";
import { ProductGrid } from "./components/ProductGrid";

export default async function Home() {
  const images = await getProductImages();

  const productos: Producto[] = productosData.map((p, i) => ({
    ...p,
    id: i + 1,
    publicId: images[i]?.publicId ?? "",
  }));

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero */}
      <div className="bg-blue-700 text-white pb-12 pt-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-blue-100 text-base">
            Calidad garantizada · Entrega a domicilio · Atención personalizada
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <ProductGrid productos={productos} />
      </main>

      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-2">
          <p className="font-semibold text-lg">{SITIO.nombre}</p>
          <p className="text-gray-400 text-sm">{SITIO.telefono}</p>
          <a
            href={`https://wa.me/${SITIO.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-green-400 hover:text-green-300 text-sm transition-colors"
          >
            Escríbenos por WhatsApp
          </a>
          <p className="text-gray-600 text-xs pt-2">
            © {new Date().getFullYear()} {SITIO.nombre} · Todos los derechos reservados
          </p>
        </div>
      </footer>
    </div>
  );
}
