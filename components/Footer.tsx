'use client';

import React from 'react';
import { ShieldCheck, MessageCircle } from 'lucide-react';

export default function Footer() {
  const whatsappNumber = '51930633732';

  return (
    <>
      {/* Footer */}
      <footer className="bg-gradient-to-r from-blue-950 via-blue-900 to-slate-900 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-orange-600" />
              <span className="text-white font-bold text-xl tracking-tight">Importaciones VILCA S.A.C.</span>
            </div>
            <div className="text-slate-300 text-sm max-w-md leading-relaxed">
              <p className="font-semibold text-white mb-1">Dirección Principal:</p>
              <p>Av. Argentina 344, Tiendas K-13 y E-55</p>
              <p>C.C. El PROGRESO II, Cercado de Lima</p>
              <p className="text-slate-400 mt-1 italic">(Referencia: Polvos Azules - Electrónicos Paruro / Las Malvinas)</p>
            </div>
          </div>
          <div className="text-slate-500 text-sm text-center md:text-right mt-4 md:mt-0">
            &copy; {new Date().getFullYear()} Importaciones Vilca S.A.C.<br className="hidden md:block" /> Todos los derechos reservados.
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20bd5a] text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group animate-pulse-soft"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle className="w-8 h-8" />
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-slate-800 text-sm font-bold py-2 px-4 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
          ¡Escríbenos!
        </span>
      </a>
    </>
  );
}
