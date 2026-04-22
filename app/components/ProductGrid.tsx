"use client";

import { useState, useMemo } from "react";
import { ProductCard } from "./ProductCard";
import { CATEGORIAS, type Categoria, type Producto } from "@/data/productos";

type Orden = "nombre" | "precioAsc" | "precioDesc";

const CATEGORIA_ENTRIES = Object.entries(CATEGORIAS) as [Categoria, string][];

export function ProductGrid({ productos }: { productos: Producto[] }) {
  const [categoriaActiva, setCategoriaActiva] = useState<Categoria | "todos">("todos");
  const [precioMin, setPrecioMin] = useState("");
  const [precioMax, setPrecioMax] = useState("");
  const [orden, setOrden] = useState<Orden>("nombre");

  const productosFiltrados = useMemo(() => {
    return productos
      .filter((p) => {
        if (categoriaActiva !== "todos" && p.categoria !== categoriaActiva) return false;
        if (precioMin && p.precio < Number(precioMin)) return false;
        if (precioMax && p.precio > Number(precioMax)) return false;
        return true;
      })
      .sort((a, b) => {
        if (orden === "precioAsc") return a.precio - b.precio;
        if (orden === "precioDesc") return b.precio - a.precio;
        return a.nombre.localeCompare(b.nombre);
      });
  }, [productos, categoriaActiva, precioMin, precioMax, orden]);

  const limpiarFiltros = () => {
    setCategoriaActiva("todos");
    setPrecioMin("");
    setPrecioMax("");
    setOrden("nombre");
  };

  const hayFiltrosActivos =
    categoriaActiva !== "todos" || precioMin !== "" || precioMax !== "";

  return (
    <div>
      <div className="mb-6 flex items-end justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Nuestros Productos</h2>
          <p className="text-gray-500 mt-1 text-sm">
            {productosFiltrados.length} de {productos.length} productos
          </p>
        </div>
        {hayFiltrosActivos && (
          <button
            onClick={limpiarFiltros}
            className="text-sm text-blue-600 hover:underline"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {/* Barra de filtros */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-8">
        <div className="flex flex-wrap gap-3 items-center">
          {/* Categorías */}
          <div className="flex flex-wrap gap-2 flex-1">
            <button
              onClick={() => setCategoriaActiva("todos")}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                categoriaActiva === "todos"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Todos
            </button>
            {CATEGORIA_ENTRIES.map(([key, label]) => (
              <button
                key={key}
                onClick={() => setCategoriaActiva(key)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  categoriaActiva === key
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Precio y orden */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-1.5">
              <span className="text-sm text-gray-500">S/</span>
              <input
                type="number"
                placeholder="Mín"
                value={precioMin}
                onChange={(e) => setPrecioMin(e.target.value)}
                className="w-20 border border-gray-200 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-gray-400 text-sm">–</span>
              <input
                type="number"
                placeholder="Máx"
                value={precioMax}
                onChange={(e) => setPrecioMax(e.target.value)}
                className="w-20 border border-gray-200 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <select
              value={orden}
              onChange={(e) => setOrden(e.target.value as Orden)}
              className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="nombre">Ordenar: A–Z</option>
              <option value="precioAsc">Precio: Menor a Mayor</option>
              <option value="precioDesc">Precio: Mayor a Menor</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid de productos */}
      {productosFiltrados.length === 0 ? (
        <div className="text-center py-24 text-gray-400">
          <svg className="w-12 h-12 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-lg font-medium text-gray-500">Sin productos para esos filtros</p>
          <button
            onClick={limpiarFiltros}
            className="mt-3 text-blue-600 hover:underline text-sm"
          >
            Ver todos los productos
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {productosFiltrados.map((p) => (
            <ProductCard key={p.id} producto={p} />
          ))}
        </div>
      )}
    </div>
  );
}
