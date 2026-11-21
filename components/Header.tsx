'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import {
  Phone,
  MapPin,
  Truck,
  Clock,
  Search,
  ClipboardList,
  Menu,
  X,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { useQuote } from '@/context/QuoteContext';
import {
  CONTACT_PHONES,
  BUSINESS_HOURS,
  getWhatsAppUrl,
} from '@/lib/contact';

const NAV_LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/catalogo', label: 'Catálogo' },
  { href: '/ubicacion', label: 'Ubicación' },
  { href: '/contacto', label: 'Contacto' },
];

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { totalItems, setIsOpen } = useQuote();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const query = searchInput.trim();
    setIsMenuOpen(false);
    if (query) {
      router.push(`/catalogo?q=${encodeURIComponent(query)}`);
    } else {
      router.push('/catalogo');
    }
  };

  const isActiveLink = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href.startsWith('/#')) return false;
    return pathname.startsWith(href);
  };

  return (
    <div className="sticky top-0 z-40">
      {/* Top Info Bar */}
      <div className="bg-slate-950 text-slate-300 text-xs border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
          <div className="flex items-center gap-4 min-w-0">
            <Link
              href="/ubicacion"
              className="inline-flex items-center gap-1.5 truncate hover:text-white transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-orange-500 shrink-0" />
              <span className="truncate">
                2 tiendas en Lima (Av. Argentina y C.C. Nicolini)
              </span>
            </Link>
            <span className="hidden xl:inline-flex items-center gap-1.5 text-slate-300 shrink-0">
              <Truck className="w-3.5 h-3.5 text-orange-500 shrink-0" />
              Envíos a todo el Perú
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-orange-500 shrink-0" />
              {BUSINESS_HOURS}
            </span>
            <div className="flex items-center gap-2.5">
              {CONTACT_PHONES.map((phone, index) => (
                <React.Fragment key={phone.id}>
                  {index > 0 && (
                    <span className="text-slate-600" aria-hidden="true">
                      /
                    </span>
                  )}
                  <a
                    href={phone.telHref}
                    className="inline-flex items-center gap-1 font-semibold text-white hover:text-orange-400 transition-colors"
                    title={`Llamar a ${phone.displayWithCode}`}
                  >
                    {index === 0 && (
                      <Phone className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                    )}
                    <span>{phone.display}</span>
                  </a>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex items-center justify-between gap-4 lg:gap-8">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
              <div className="w-10 h-10 rounded-xl bg-blue-950 text-orange-500 flex items-center justify-center shadow-sm group-hover:bg-blue-900 transition-colors">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Importaciones
                </span>
                <span className="text-xl sm:text-2xl font-black text-blue-950 tracking-tight">
                  VILCA <span className="text-orange-600">S.A.C.</span>
                </span>
              </div>
            </Link>

            {/* Desktop Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="hidden md:flex flex-1 max-w-2xl"
              role="search"
            >
              <div className="relative flex w-full">
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="¿Qué equipo o marca estás buscando? (Ej. PE-7853, KOCOM, Cerco...)"
                  aria-label="Buscar equipos o marcas"
                  className="w-full pl-4 pr-10 py-2.5 bg-slate-50 border border-slate-300 border-r-0 rounded-l-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-950 transition-colors"
                />
                {searchInput && (
                  <button
                    type="button"
                    onClick={() => setSearchInput('')}
                    className="absolute right-14 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                    aria-label="Limpiar búsqueda"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 bg-orange-600 hover:bg-orange-700 text-white font-semibold px-4 rounded-r-lg text-sm transition-colors shrink-0 cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  <span className="hidden lg:inline">Buscar</span>
                </button>
              </div>
            </form>

            {/* Right Actions: Quote Button + Mobile Menu Button */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="relative inline-flex items-center gap-2.5 bg-blue-950 hover:bg-blue-900 text-white px-3.5 sm:px-4 py-2.5 rounded-lg font-semibold text-sm transition-all shadow-sm cursor-pointer"
                aria-label="Abrir lista de cotización"
              >
                <ClipboardList className="w-5 h-5 text-orange-400 shrink-0" />
                <span className="hidden sm:inline">Lista de Cotización</span>
                <span
                  className={`inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full text-xs font-extrabold transition-colors ${
                    totalItems > 0
                      ? 'bg-orange-600 text-white'
                      : 'bg-white/15 text-slate-200'
                  }`}
                >
                  {totalItems}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                className="md:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:text-orange-600 hover:border-orange-300 transition-colors cursor-pointer"
                aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="mt-3 flex md:hidden"
            role="search"
          >
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="¿Qué equipo o marca estás buscando?"
              aria-label="Buscar equipos o marcas"
              className="flex-1 pl-3.5 pr-3 py-2 bg-slate-50 border border-slate-300 border-r-0 rounded-l-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-950"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center bg-orange-600 hover:bg-orange-700 text-white px-3.5 rounded-r-lg transition-colors cursor-pointer"
              aria-label="Buscar"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Desktop Navigation Bar */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:block bg-blue-950 text-white border-t border-blue-900"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-11">
            <div className="flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const active = isActiveLink(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-4 py-2 rounded-md text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-orange-600 text-white'
                        : 'text-slate-200 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-4 text-xs">
              <span className="hidden lg:inline text-slate-400">
                Distribuidor Mayorista: BELCOM · KOCOM · HAGROY · LINSEG
              </span>
            </div>
          </div>
        </nav>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200 shadow-lg">
            <nav aria-label="Navegación móvil" className="px-4 py-3 space-y-1">
              {NAV_LINKS.map((link) => {
                const active = isActiveLink(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-orange-50 text-orange-700 border-l-4 border-orange-600'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-blue-950'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="pt-3 mt-2 border-t border-slate-200 space-y-2">
                {CONTACT_PHONES.map((phone) => (
                  <a
                    key={phone.id}
                    href={getWhatsAppUrl(phone.waNumber)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white px-4 py-2.5 rounded-lg text-sm font-bold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp {phone.display}
                  </a>
                ))}
              </div>
            </nav>
          </div>
        )}
      </header>
    </div>
  );
}
