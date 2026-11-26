'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ShieldCheck,
  MessageCircle,
  ChevronRight,
  Truck,
  Store,
  Wrench,
  Layers,
  CheckCircle2,
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import ProductModal from '@/components/ProductModal';
import { products, type Product } from '@/lib/products';
import { PRIMARY_PHONE, getWhatsAppUrl } from '@/lib/contact';

// 8 productos variados de lib/products.ts cubriendo las 4 marcas y líneas principales
const FEATURED_PRODUCT_IDS = [1, 2, 3, 4, 6, 12, 20, 37];

const CATEGORY_CARDS = [
  {
    title: 'Videoporteros Casa',
    subtitle: 'Kits con monitor 4.3" y 7", grabación SD y WiFi',
    category: 'Linea Casa-Video',
    image: 'https://i.postimg.cc/0y6kMyt4/PE-7853.jpg',
  },
  {
    title: 'Intercomunicadores Casa',
    subtitle: 'Porteros de aluminio y audio nítido residencial',
    category: 'Linea Casa-Audio',
    image: 'https://i.postimg.cc/W41zMmnz/Imagen-para-presentacion-product-202605061930.jpg',
  },
  {
    title: 'Edificios · Audio',
    subtitle: 'Porteros múltiples, centrales y citófonos de dpto.',
    category: 'Linea Edificio-Audio',
    image: 'https://i.postimg.cc/T1Fgs7kG/Imagen-para-presentacion-product-202605061947.jpg',
  },
  {
    title: 'Edificios · Video',
    subtitle: 'Centrales digitales y porteros con cámara a color',
    category: 'Linea Edificio-Video',
    image: 'https://i.postimg.cc/prY90MkY/Mejora-presentacion-producto-202604011559.jpg',
  },
  {
    title: 'Cercos Eléctricos',
    subtitle: 'Electrificadores de alto voltaje y controles RF',
    category: 'Cercos',
    image: 'https://i.postimg.cc/cHc0ygHt/MAX1-R1.jpg',
  },
  {
    title: 'Alarmas Comunitarias',
    subtitle: 'Paneles 4G, perifoneo vecinal y pulsadores',
    category: 'Alarmas',
    image: 'https://i.postimg.cc/J0680fjB/G4G.jpg',
  },
  {
    title: 'Conserjería y Hotelería',
    subtitle: 'Monitores táctiles y centrales para recepción',
    category: 'Conserjería',
    image: 'https://i.postimg.cc/tgW9kmG6/KCV-464.jpg',
  },
  {
    title: 'Cerraduras y Accesorios',
    subtitle: 'Cerraduras eléctricas reversibles y fuentes 12V',
    category: 'Accesorios',
    image: 'https://i.postimg.cc/x8SmTWSV/Imagen-para-presentacion-product-202605070852.jpg',
  },
];

const BRAND_SHOWCASE = [
  {
    name: 'BELCOM',
    tagline: 'Videoporteros, intercomunicadores y accesorios',
  },
  {
    name: 'KOCOM',
    tagline: 'Sistemas digitales para edificios, hoteles y conserjería',
  },
  {
    name: 'HAGROY',
    tagline: 'Electrificadores de alta potencia y alarmas 4G',
  },
  {
    name: 'LINSEG',
    tagline: 'Cercos eléctricos perimetrales y paneles vecinales',
  },
];

const TRUST_BLOCKS = [
  {
    icon: Truck,
    title: 'Envíos a todo el Perú',
    description: 'Despachos el mismo día en Lima y envíos seguros por agencia a provincias.',
  },
  {
    icon: ShieldCheck,
    title: 'Productos con Garantía',
    description: 'Equipos originales de fábrica con respaldo directo de Importaciones Vilca.',
  },
  {
    icon: Store,
    title: 'Recojo en 2 Tiendas',
    description: '2 locales en Cercado de Lima: C.C. El Progreso II y C.C. Nicolini.',
    href: '/ubicacion',
    linkLabel: 'Ver ubicaciones y mapas',
  },
  {
    icon: Wrench,
    title: 'Soporte para Instaladores',
    description: 'Asesoría técnica en compatibilidad y precios especiales para proyectos.',
  },
];

export default function LandingPage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const featuredProducts = useMemo(() => {
    const byId = new Map(products.map((p) => [p.id, p]));
    return FEATURED_PRODUCT_IDS.map((id) => byId.get(id)).filter(
      (p): p is Product => Boolean(p)
    );
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const product of products) {
      counts[product.category] = (counts[product.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const brandCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const product of products) {
      counts[product.brand] = (counts[product.brand] ?? 0) + 1;
    }
    return counts;
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
      <Header />

      <main className="flex-grow">
        {/* 1. Hero Principal Corporativo */}
        <section
          id="inicio"
          className="relative bg-[#07112E] text-white overflow-hidden border-b border-slate-800"
        >
          {/* Imagen real de la tienda nítida */}
          <Image
            src="/tienda-portada.png"
            alt="Tienda Importaciones Vilca S.A.C."
            fill
            priority
            sizes="100vw"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* Capa de contraste degradada azul marino institucional (escritorio: horizontal abierta a la derecha) */}
          <div
            className="hidden md:block absolute inset-0 pointer-events-none"
            aria-hidden="true"
            style={{
              background:
                'linear-gradient(90deg, rgba(7, 17, 46, 0.85) 0%, rgba(11, 25, 66, 0.55) 48%, rgba(11, 25, 66, 0.22) 100%)',
            }}
          />

          {/* Capa de contraste vertical suave para lectura en móviles */}
          <div
            className="md:hidden absolute inset-0 pointer-events-none"
            aria-hidden="true"
            style={{
              background:
                'linear-gradient(180deg, rgba(7, 17, 46, 0.82) 0%, rgba(11, 25, 66, 0.68) 55%, rgba(11, 25, 66, 0.45) 100%)',
            }}
          />

          {/* Patrón sutil de puntos tecnológicos */}
          <div
            className="absolute inset-0 opacity-25 pointer-events-none"
            aria-hidden="true"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.3) 1px, transparent 0)',
              backgroundSize: '28px 28px',
            }}
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-600/15 border border-orange-500/40 text-orange-400 font-semibold text-xs uppercase tracking-wider mb-5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Importadores Directos · Mayorista y Minorista</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] mb-5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
                  Intercomunicadores, Videoporteros, Cercos Eléctricos y{' '}
                  <span className="text-orange-500">Alarmas</span>
                </h1>

                <p className="text-base sm:text-lg text-slate-100 leading-relaxed mb-8 max-w-2xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
                  Abastecemos proyectos residenciales, edificios, constructoras e instaladores en todo el Perú con stock permanente de{' '}
                  <strong className="text-white">BELCOM, KOCOM, HAGROY y LINSEG</strong>.
                </p>

                <div className="flex flex-col sm:flex-row gap-3.5">
                  <Link
                    href="/catalogo"
                    className="inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-7 py-3.5 rounded-xl font-bold text-base transition-all shadow-lg shadow-orange-600/25"
                  >
                    Ver Catálogo Completo
                    <ChevronRight className="w-5 h-5" />
                  </Link>
                  <a
                    href={getWhatsAppUrl(
                      PRIMARY_PHONE.waNumber,
                      'Hola Importaciones Vilca S.A.C., deseo asesoría para cotizar equipos de seguridad electrónica.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#07112E]/80 hover:bg-[#07112E] backdrop-blur-sm text-white border border-white/30 px-6 py-3.5 rounded-xl font-bold text-base transition-colors shadow-lg"
                  >
                    <MessageCircle className="w-5 h-5 text-[#25D366]" />
                    Cotizar por WhatsApp
                  </a>
                </div>
              </div>

              {/* Panel técnico lateral */}
              <div className="lg:col-span-5">
                <div
                  className="backdrop-blur-md border border-white/15 shadow-2xl rounded-2xl p-6 sm:p-7 space-y-5"
                  style={{ backgroundColor: 'rgba(7, 17, 46, 0.72)' }}
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-orange-400">
                        Catálogo Técnico en Línea
                      </p>
                      <h2 className="text-lg font-bold text-white mt-0.5">
                        Arma tu cotización en minutos
                      </h2>
                    </div>
                    <div className="w-11 h-11 rounded-xl bg-orange-600/20 border border-orange-500/30 flex items-center justify-center text-orange-400">
                      <Layers className="w-5 h-5" />
                    </div>
                  </div>

                  <ul className="space-y-3 text-sm text-slate-200">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">{products.length} equipos disponibles</strong>{' '}
                        con ficha técnica detallada.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                      <span>
                        Precios referenciales claros y atención preferencial para instaladores.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                      <span>
                        2 tiendas físicas en Cercado de Lima (C.C. El Progreso II y C.C. Nicolini) y envíos a provincia.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Grilla de Categorías / Líneas */}
        <section id="lineas-de-negocio" className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-orange-600 mb-1.5">
                  Líneas de Productos
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-blue-950 tracking-tight">
                  Explora por Categoría
                </h2>
              </div>
              <Link
                href="/catalogo"
                className="inline-flex items-center gap-1 text-sm font-bold text-orange-600 hover:text-orange-700 transition-colors"
              >
                Ver todas las líneas
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {CATEGORY_CARDS.map((card) => {
                const count = categoryCounts[card.category] ?? 0;
                return (
                  <Link
                    key={card.category}
                    href={`/catalogo?category=${encodeURIComponent(card.category)}`}
                    className="group bg-slate-50 hover:bg-white border border-slate-200 hover:border-orange-500/60 rounded-xl p-4 flex items-center gap-4 transition-all duration-200 hover:shadow-md"
                  >
                    <div className="relative w-18 h-18 rounded-lg bg-white border border-slate-200 shrink-0 overflow-hidden p-1.5">
                      <Image
                        src={card.image}
                        alt={card.title}
                        fill
                        sizes="72px"
                        className="object-contain p-1 transition-transform duration-300 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-extrabold text-blue-950 group-hover:text-orange-600 transition-colors leading-snug">
                        {card.title}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                        {card.subtitle}
                      </p>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-900 mt-2">
                        {count} {count === 1 ? 'equipo' : 'equipos'}
                        <ChevronRight className="w-3.5 h-3.5 text-orange-600 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Productos Destacados (8 equipos variados) */}
        <section className="py-16 bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-orange-600 mb-1.5">
                  Selección Destacada
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-blue-950 tracking-tight">
                  Equipos más solicitados
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Añade directamente a tu lista de cotización o revisa su ficha técnica.
                </p>
              </div>
              <Link
                href="/catalogo"
                className="inline-flex items-center justify-center gap-2 bg-blue-950 hover:bg-blue-900 text-white px-5 py-2.5 rounded-lg text-sm font-bold transition-colors shrink-0 self-start sm:self-auto"
              >
                Ver todo el catálogo ({products.length})
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onViewDetails={setSelectedProduct}
                />
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/catalogo"
                className="inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-8 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all shadow-md hover:shadow-lg"
              >
                Ver todo el catálogo
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* 4. Barra de Marcas */}
        <section className="py-14 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-xs font-extrabold uppercase tracking-widest text-orange-600 mb-1.5">
                Distribuidores Autorizados
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-blue-950 tracking-tight">
                Compra por Marca
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {BRAND_SHOWCASE.map((brand) => {
                const count = brandCounts[brand.name] ?? 0;
                return (
                  <Link
                    key={brand.name}
                    href={`/catalogo?brand=${encodeURIComponent(brand.name)}`}
                    className="group bg-slate-50 hover:bg-blue-950 border border-slate-200 hover:border-blue-950 rounded-xl p-6 transition-all duration-200 hover:shadow-lg flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-2xl font-black tracking-wider text-blue-950 group-hover:text-white transition-colors">
                          {brand.name}
                        </span>
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white group-hover:bg-orange-600 text-blue-950 group-hover:text-white border border-slate-200 group-hover:border-orange-600 transition-colors">
                          {count} prod.
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 group-hover:text-slate-300 leading-relaxed transition-colors">
                        {brand.tagline}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-orange-600 group-hover:text-orange-400">
                      Ver equipos {brand.name}
                      <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Franja de Confianza (4 bloques con íconos) */}
        <section className="py-14 bg-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {TRUST_BLOCKS.map((block) => {
                const Icon = block.icon;
                return (
                  <div
                    key={block.title}
                    className="bg-white border border-slate-200 rounded-xl p-6 flex items-start gap-4 shadow-xs"
                  >
                    <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-sm font-extrabold text-blue-950 mb-1">
                        {block.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {block.description}
                      </p>
                      {'href' in block && block.href && (
                        <Link
                          href={block.href}
                          className="inline-flex items-center gap-1 text-xs font-bold text-orange-600 hover:text-orange-700 mt-2 transition-colors"
                        >
                          {block.linkLabel}
                          <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Modal de Ficha Técnica para productos destacados */}
      <ProductModal
        key={selectedProduct?.id ?? 'closed'}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
