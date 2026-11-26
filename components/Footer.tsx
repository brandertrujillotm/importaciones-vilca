'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  MessageCircle,
  MapPin,
  Phone,
  Mail,
  Clock,
  BookOpen,
  Truck,
  Award,
  ChevronRight,
  X,
} from 'lucide-react';
import {
  STORE_LOCATIONS,
  CONTACT_PHONES,
  CONTACT_EMAIL,
  BUSINESS_HOURS,
  getWhatsAppUrl,
} from '@/lib/contact';

const BRANDS = ['BELCOM', 'KOCOM', 'HAGROY', 'LINSEG'];

export default function Footer() {
  const [waMenuOpen, setWaMenuOpen] = useState(false);
  const waContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!waMenuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        waContainerRef.current &&
        !waContainerRef.current.contains(event.target as Node)
      ) {
        setWaMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setWaMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [waMenuOpen]);

  return (
    <>
      <footer className="bg-slate-950 text-slate-300 border-t-4 border-orange-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Columna 1: Datos de tienda (2 sedes + 2 teléfonos) */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Link
                  href="/"
                  className="inline-flex items-center bg-white rounded-xl px-3.5 py-2 shadow-sm hover:opacity-95 transition-opacity"
                >
                  <Image
                    src="/logo-icon.png"
                    alt="Importaciones Vilca S.A.C."
                    width={1654}
                    height={632}
                    className="h-10 sm:h-11 w-auto object-contain"
                  />
                </Link>
                <p className="text-[11px] uppercase tracking-wider text-slate-400">
                  Seguridad Electrónica Mayorista
                </p>
              </div>

              <ul className="space-y-3 text-sm">
                {STORE_LOCATIONS.map((store) => (
                  <li key={store.id} className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-1" />
                    <a
                      href={store.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="leading-relaxed hover:text-white transition-colors"
                    >
                      <span className="block text-xs font-bold uppercase tracking-wide text-orange-400">
                        {store.name}
                      </span>
                      <span>{store.address}</span>
                    </a>
                  </li>
                ))}

                {CONTACT_PHONES.map((phone) => (
                  <li key={phone.id} className="flex items-center justify-between gap-2 pt-0.5">
                    <a
                      href={phone.telHref}
                      className="inline-flex items-center gap-2 hover:text-white transition-colors font-medium"
                    >
                      <Phone className="w-4 h-4 text-orange-500 shrink-0" />
                      <span>{phone.displayWithCode}</span>
                    </a>
                    <a
                      href={getWhatsAppUrl(phone.waNumber)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#25D366] hover:text-[#4ade80] transition-colors shrink-0"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp
                    </a>
                  </li>
                ))}

                <li className="flex items-center gap-2.5 pt-1">
                  <Mail className="w-4 h-4 text-orange-500 shrink-0" />
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="hover:text-white transition-colors"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li className="flex items-center gap-2.5 text-xs text-slate-400">
                  <Clock className="w-4 h-4 text-orange-500 shrink-0" />
                  <span>{BUSINESS_HOURS}</span>
                </li>
              </ul>
            </div>

            {/* Columna 2: Enlaces rápidos */}
            <div>
              <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4 pb-2 border-b border-slate-800">
                Enlaces Rápidos
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 hover:text-orange-400 transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-orange-500" />
                    Inicio
                  </Link>
                </li>
                <li>
                  <Link
                    href="/catalogo"
                    className="inline-flex items-center gap-1.5 hover:text-orange-400 transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-orange-500" />
                    Catálogo de Productos
                  </Link>
                </li>
                <li>
                  <Link
                    href="/ubicacion"
                    className="inline-flex items-center gap-1.5 hover:text-orange-400 transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-orange-500" />
                    Ubicación (2 Sedes)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contacto"
                    className="inline-flex items-center gap-1.5 hover:text-orange-400 transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-orange-500" />
                    Contacto y Cotizaciones
                  </Link>
                </li>
              </ul>
            </div>

            {/* Columna 3: Líneas / Marcas */}
            <div>
              <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4 pb-2 border-b border-slate-800">
                Líneas y Marcas
              </h3>
              <ul className="space-y-2.5 text-sm">
                {BRANDS.map((brand) => (
                  <li key={brand}>
                    <Link
                      href={`/catalogo?brand=${encodeURIComponent(brand)}`}
                      className="inline-flex items-center gap-1.5 hover:text-orange-400 transition-colors font-medium"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-orange-500" />
                      Equipos {brand}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-slate-400 mt-4 leading-relaxed">
                Videoporteros, intercomunicadores de casa y edificio, cercos eléctricos, alarmas comunitarias y accesorios originales.
              </p>
            </div>

            {/* Columna 4: Ayuda al cliente */}
            <div>
              <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4 pb-2 border-b border-slate-800">
                Ayuda al Cliente
              </h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2.5">
                  <Award className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white font-semibold leading-tight">Garantía de Fábrica</p>
                    <p className="text-xs text-slate-400">
                      Respaldo directo en todos nuestros equipos importados.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <Truck className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white font-semibold leading-tight">Envíos a Todo el Perú</p>
                    <p className="text-xs text-slate-400">
                      Despachos inmediatos en Lima y agencias a provincia.
                    </p>
                  </div>
                </li>
                <li className="pt-1">
                  <Link
                    href="/contacto"
                    className="inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 hover:border-orange-500 text-white text-xs font-semibold transition-colors w-full"
                  >
                    <BookOpen className="w-4 h-4 text-orange-500 shrink-0" />
                    <span>Libro de Reclamaciones</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800/80 bg-slate-950/90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <p>
              &copy; {new Date().getFullYear()} Importaciones Vilca S.A.C. Todos los derechos reservados.
            </p>
            <p>Importadores Directos de Seguridad Electrónica · Lima, Perú</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button con menú desplegable de 2 asesores */}
      <div ref={waContainerRef} className="fixed bottom-6 right-6 z-30 flex flex-col items-end">
        {waMenuOpen && (
          <div
            role="menu"
            aria-label="Asesores de WhatsApp"
            className="mb-3 w-72 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-fade-in"
          >
            <div className="bg-slate-950 text-white px-4 py-3 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-orange-400">
                  Atención por WhatsApp
                </p>
                <p className="text-sm font-bold leading-tight mt-0.5">
                  Elige un asesor comercial
                </p>
              </div>
              <button
                type="button"
                onClick={() => setWaMenuOpen(false)}
                className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Cerrar menú de WhatsApp"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-2.5 space-y-2 bg-slate-50">
              {CONTACT_PHONES.map((phone) => (
                <a
                  key={phone.id}
                  href={getWhatsAppUrl(
                    phone.waNumber,
                    'Hola Importaciones Vilca S.A.C., deseo consultar por equipos de seguridad electrónica.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setWaMenuOpen(false)}
                  role="menuitem"
                  className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white border border-slate-200 hover:border-[#25D366] hover:bg-emerald-50/40 transition-all group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-[#25D366]/15 text-[#16a34a] flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-500">
                        {phone.label}
                      </p>
                      <p className="text-sm font-extrabold text-slate-900">
                        {phone.displayWithCode}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#16a34a] shrink-0" />
                </a>
              ))}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setWaMenuOpen((prev) => !prev)}
          className="relative bg-[#25D366] hover:bg-[#20bd5a] text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer animate-pulse-soft"
          aria-label="Contactar por WhatsApp"
          aria-expanded={waMenuOpen}
        >
          {waMenuOpen ? (
            <X className="w-7 h-7" />
          ) : (
            <MessageCircle className="w-7 h-7" />
          )}
          {!waMenuOpen && (
            <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-white text-slate-900 text-xs font-bold py-2 px-3.5 rounded-lg shadow-lg border border-slate-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
              Escríbenos por WhatsApp
            </span>
          )}
        </button>
      </div>
    </>
  );
}
