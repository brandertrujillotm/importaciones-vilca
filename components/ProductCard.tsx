'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ClipboardPlus, Check, Eye, FileText } from 'lucide-react';
import type { Product } from '@/lib/products';
import { useQuote, parseProductPrice } from '@/context/QuoteContext';
import ProductModal from '@/components/ProductModal';

interface ProductCardProps {
  product: Product;
  onViewDetails?: (product: Product) => void;
}

export default function ProductCard({ product, onViewDetails }: ProductCardProps) {
  const { items, addItem } = useQuote();
  const [justAdded, setJustAdded] = useState(false);
  const [localModalOpen, setLocalModalOpen] = useState(false);

  const existingItem = items.find((item) => item.product.id === product.id);
  const inQuoteQty = existingItem?.quantity ?? 0;
  const numericPrice = parseProductPrice(product.price);

  const handleAdd = () => {
    addItem(product, 1);
    setJustAdded(true);
    window.setTimeout(() => {
      setJustAdded(false);
    }, 1500);
  };

  const handleOpenModal = () => {
    if (onViewDetails) {
      onViewDetails(product);
    } else {
      setLocalModalOpen(true);
    }
  };

  return (
    <>
      <article className="group bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col hover:border-[#1B2A6B]/40 hover:shadow-lg transition-all duration-200">
        {/* Zona superior: Fondo estudio degradado gris técnico */}
        <button
          type="button"
          onClick={handleOpenModal}
          className="relative aspect-square w-full bg-gradient-to-b from-[#F8FAFC] to-[#E2E8F0]/80 border-b border-slate-100 overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1B2A6B]"
          aria-label={`Ver ficha técnica de ${product.name}`}
        >
          {/* Etiqueta discreta de la tienda */}
          <span className="absolute top-3 left-3 z-10 inline-block bg-white/90 backdrop-blur-sm text-[#1B2A6B] text-[10px] font-bold tracking-wide px-2.5 py-1 rounded-full shadow-xs border border-slate-200/80">
            Importaciones Vilca
          </span>

          {/* Etiqueta discreta Ficha PDF */}
          {product.datasheet && (
            <span
              className="absolute top-3 right-3 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/95 text-[#1B2A6B] border border-slate-200/90 shadow-xs"
              title="Incluye ficha técnica descargable en PDF"
            >
              <FileText className="w-3 h-3 text-red-600 shrink-0" />
              Ficha PDF
            </span>
          )}

          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 28vw"
            className="object-contain p-5 pt-10 drop-shadow-[0_10px_10px_rgba(15,23,42,0.16)] transition-transform duration-300 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        </button>

        {/* Zona inferior: Contenido en fondo blanco */}
        <div className="bg-white p-4 sm:p-5 flex flex-col flex-1 text-center">
          {/* Marca del equipo */}
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 truncate mb-1">
            {product.brand}
          </p>

          {/* Nombre del producto */}
          <h3 className="text-sm sm:text-base font-semibold text-[#0F172A] leading-snug line-clamp-2 min-h-[2.5rem] mb-2.5">
            <button
              type="button"
              onClick={handleOpenModal}
              className="text-center hover:text-[#1B2A6B] hover:underline underline-offset-2 transition-colors cursor-pointer"
            >
              {product.name}
            </button>
          </h3>

          {/* Precio destacado */}
          <div className="mb-4 flex items-center justify-center">
            {numericPrice !== null ? (
              <div className="inline-flex items-baseline gap-1.5">
                <span className="text-lg font-bold text-[#1B2A6B] tracking-tight">
                  {product.price}
                </span>
                <span className="text-[11px] font-medium text-slate-400">Ref.</span>
              </div>
            ) : (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">
                Precio: Consultar
              </span>
            )}
          </div>

          {/* Botones alineados abajo */}
          <div className="mt-auto space-y-2">
            <button
              type="button"
              onClick={handleAdd}
              className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-3.5 rounded-xl text-sm font-bold transition-all cursor-pointer shadow-xs ${
                justAdded
                  ? 'bg-emerald-600 text-white'
                  : inQuoteQty > 0
                  ? 'bg-[#1B2A6B] hover:bg-[#142054] text-white'
                  : 'bg-orange-600 hover:bg-orange-700 text-white'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4 shrink-0" />
                  <span>¡Añadido! ({inQuoteQty})</span>
                </>
              ) : inQuoteQty > 0 ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>En cotización ({inQuoteQty}) · +1</span>
                </>
              ) : (
                <>
                  <ClipboardPlus className="w-4 h-4 shrink-0" />
                  <span>Añadir para Cotizar</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleOpenModal}
              className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold text-[#1B2A6B] bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-[#1B2A6B]/40 transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              Ver ficha
            </button>
          </div>
        </div>
      </article>

      {!onViewDetails && localModalOpen && (
        <ProductModal
          key={product.id}
          product={product}
          onClose={() => setLocalModalOpen(false)}
        />
      )}
    </>
  );
}
