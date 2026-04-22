export type Categoria =
  | "comercial"
  | "industrial"
  | "cocina"
  | "precision"
  | "joyeria"
  | "corporal";

export const CATEGORIAS: Record<Categoria, string> = {
  comercial: "Comercial",
  industrial: "Industrial",
  cocina: "Cocina",
  precision: "Precisión",
  joyeria: "Joyería",
  corporal: "Corporal",
};

// Edita aquí la info de tu negocio
export const SITIO = {
  nombre: "Comercial Carlos",
  descripcion: "Tu tienda de confianza en balanzas y equipos de medición",
  whatsapp: "51961356687", // Cambia por tu número (sin + ni espacios)
  telefono: "+51 961356687",
};

export interface ProductoBase {
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: Categoria;
}

export interface Producto extends ProductoBase {
  id: number;
  publicId: string;
}

// Edita los datos de tus 8 productos aquí.
// El orden es: balancita1 = producto[0], balancita2 = producto[1], etc.
export const productosData: ProductoBase[] = [
  {
    nombre: "Balanza Comercial Digital",
    descripcion:
      "Ideal para tiendas y mercados. Display LCD de alta precisión.",
    precio: 150,
    categoria: "comercial",
  },
  {
    nombre: "Balanza de Cocina",
    descripcion: "Perfecta para el hogar y repostería. Capacidad hasta 5 kg.",
    precio: 45,
    categoria: "cocina",
  },
  {
    nombre: "Balanza Industrial",
    descripcion: "Robusta para cargas pesadas en almacenes e industrias.",
    precio: 850,
    categoria: "industrial",
  },
  {
    nombre: "Balanza de Precisión",
    descripcion: "Alta exactitud para laboratorio, farmacia y química.",
    precio: 320,
    categoria: "precision",
  },
  {
    nombre: "Balanza para Joyería",
    descripcion: "Precisión al miligramo para joyeros y orfebres.",
    precio: 220,
    categoria: "joyeria",
  },
  {
    nombre: "Balanza Corporal",
    descripcion: "Control de peso personal con pantalla grande y clara.",
    precio: 85,
    categoria: "corporal",
  },
  {
    nombre: "Balanza Comercial con Impresora",
    descripcion: "Con impresión de tickets, perfecta para supermercados.",
    precio: 280,
    categoria: "comercial",
  },
  {
    nombre: "Balanza de Cocina Pro",
    descripcion:
      "Tara automática, múltiples unidades y pantalla retroiluminada.",
    precio: 65,
    categoria: "cocina",
  },
];
