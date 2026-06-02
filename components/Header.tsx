'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Phone, ShieldCheck, MessageCircle, Menu, X } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const whatsappNumber = '51930633732';

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md border-b-4 border-orange-600">
      {/* Announcement Bar */}
      <div className="bg-gradient-to-r from-orange-600 to-amber-900 overflow-hidden whitespace-nowrap py-2">
        <div className="inline-block animate-marquee">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="text-white font-bold text-sm tracking-wide mx-4">
              🚀 Hacemos envíos a Lima y Provincia - Entrega segura e inmediata 🚀
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 md:py-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Link href="/" className="relative block">
              <div className="flex flex-col justify-center">
                <span className="text-base font-semibold text-blue-950 leading-none mb-0.5">Importaciones</span>
                <span className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent leading-none tracking-tighter">VILCA S.A.C</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-slate-600 hover:text-orange-600 font-medium transition-colors">Inicio</Link>
            <Link href="/catalogo" className="text-slate-600 hover:text-orange-600 font-medium transition-colors">Catálogo</Link>
            <Link href="/#ubicacion" className="text-slate-600 hover:text-orange-600 font-medium transition-colors">Ubicación</Link>
            <Link href="/contacto" className="text-slate-600 hover:text-orange-600 font-medium transition-colors">Contacto</Link>
          </nav>

          {/* Contact Button */}
          <div className="hidden md:flex items-center">
            <a 
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-full font-medium transition-all shadow-sm hover:shadow-md"
            >
              <Phone className="w-4 h-4 text-amber-500" />
              <span>930 633 732</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-600 hover:text-orange-600 focus:outline-none"
            >
              {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-lg">
          <div className="px-4 pt-2 pb-4 space-y-1">
            <Link href="/" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-orange-600 hover:bg-slate-50 rounded-md">Inicio</Link>
            <Link href="/catalogo" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-orange-600 hover:bg-slate-50 rounded-md">Catálogo</Link>
            <Link href="/#ubicacion" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-orange-600 hover:bg-slate-50 rounded-md">Ubicación</Link>
            <Link href="/contacto" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-orange-600 hover:bg-slate-50 rounded-md">Contacto</Link>
            <a 
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center justify-center gap-2 bg-orange-600 text-white px-4 py-3 rounded-md font-medium"
            >
              <MessageCircle className="w-5 h-5" />
              Contactar por WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
