'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  X,
  CheckCircle2,
  ClipboardPlus,
  Check,
  MessageCircle,
  Plus,
  Minus,
  ShieldCheck,
  Tag,
  FileDown,
} from 'lucide-react';
import type { Product } from '@/lib/products';
import { useQuote, parseProductPrice } from '@/context/QuoteContext';
import { formatProductName, splitPriceDisplay } from '@/lib/formatProductName';
import {
  PRIMARY_PHONE,
  ADDITIONAL_PHONES,
  getWhatsAppUrl,
} from '@/lib/contact';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const { addItem, setIsOpen } = useQuote();
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  // Bloquear scroll y cerrar con Escape cuando el modal está visible
  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const numericPrice = parseProductPrice(product.price);
  const priceParts = numericPrice !== null ? splitPriceDisplay(product.price) : null;
  const hasRealDescription =
    Boolean(product.description) &&
    product.description.trim().toLowerCase() !== 'haz clic para ver detalles';

  const displayDescription = hasRealDescription
    ? product.description
    : `Equipo de seguridad electrónica marca ${product.brand} de la línea ${product.category}. Respaldo con garantía directa y asesoría técnica para proyectos e instaladores.`;

  const whatsappMessage = `Hola Importaciones Vilca S.A.C., deseo consultar disponibilidad y precio del equipo: ${product.name} (Marca: ${product.brand}, Precio ref.: ${product.price}).`;
  const primaryWhatsappUrl = getWhatsAppUrl(PRIMARY_PHONE.waNumber, whatsappMessage);

  const handleAddToQuote = () => {
    addItem(product, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => {
      setAddedFeedback(false);
    }, 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div className="relative z-10 w-full max-w-3xl max-h-[90vh] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-fade-in">
        {/* Top Bar */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 bg-slate-950 text-white border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-300">
            <ShieldCheck className="w-4 h-4 text-orange-500" />
            <span>Ficha Técnica de Producto</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Cerrar ficha técnica"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-5 sm:p-7">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
            {/* Image Column */}
            <div className="md:col-span-5 flex flex-col">
              <div className="relative aspect-square w-full bg-gradient-to-b from-[#F8FAFC] to-[#E2E8F0]/80 rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
                {/* Sello destacado de la tienda */}
                <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold tracking-wide bg-gradient-to-r from-[#1B2A6B] to-[#0F172A] text-white border border-orange-500/50 shadow-md">
                  <ShieldCheck className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                  Importaciones Vilca
                </span>

                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 90vw, 320px"
                  className="object-contain px-5 pb-5 pt-12 sm:pt-14 drop-shadow-[0_12px_12px_rgba(15,23,42,0.18)]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-slate-500 px-1">
                <span>Código ref.: #{String(product.id).padStart(3, '0')}</span>
                <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Garantía directa
                </span>
              </div>
            </div>

            {/* Info Column */}
            <div className="md:col-span-7 flex flex-col">
              {/* Category */}
              <div className="flex items-center mb-3">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                  <Tag className="w-3 h-3 text-orange-600" />
                  {product.category}
                </span>
              </div>

              {/* Encabezado ejecutivo con barra lateral de acento naranja */}
              <div className="border-l-4 border-[#F97316] pl-4 mb-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                  MARCA: {product.brand}
                </p>

                <h2
                  id="product-modal-title"
                  className="text-2xl sm:text-4xl font-black text-[#0F172A] leading-tight tracking-tight flex flex-wrap items-center gap-x-2 gap-y-1.5"
                >
                  {formatProductName(product.name, { size: 'modal' })}
                </h2>
              </div>

              {/* Bloque de precio limpio */}
              <div className="mb-5">
                {numericPrice !== null ? (
                  <div className="bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2.5 inline-flex flex-wrap items-baseline gap-2">
                    <div className="inline-flex items-baseline gap-1">
                      {priceParts ? (
                        <>
                          <span className="text-base font-bold text-slate-500">
                            {priceParts.symbol}
                          </span>
                          <span className="text-2xl sm:text-3xl font-black text-[#1B2A6B] tracking-tight">
                            {priceParts.amount}
                          </span>
                        </>
                      ) : (
                        <span className="text-2xl sm:text-3xl font-black text-[#1B2A6B] tracking-tight">
                          {product.price}
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-medium text-slate-500">
                      Precio referencial (consultar por volumen)
                    </span>
                  </div>
                ) : (
                  <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl px-4 py-2.5 inline-flex flex-wrap items-baseline gap-2">
                    <span className="text-base font-extrabold text-amber-800">
                      Consultar precio
                    </span>
                    <span className="text-xs text-amber-700">
                      · Solicita tarifa vigente
                    </span>
                  </div>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                {displayDescription}
              </p>

              {/* Technical Specs */}
              {product.specs && product.specs.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                    Especificaciones Técnicas
                  </h3>
                  <ul className="space-y-2 bg-slate-50 border border-slate-200 rounded-xl p-4">
                    {product.specs.map((spec, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-800"
                      >
                        <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                        <span className="leading-snug">{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Actions */}
              <div className="mt-auto space-y-3 pt-2">
                <div className="flex items-center gap-3">
                  {/* Quantity */}
                  <div className="inline-flex items-center border border-slate-300 rounded-xl bg-white overflow-hidden shrink-0">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-9 h-11 flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                      aria-label="Disminuir cantidad"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center text-sm font-bold text-slate-900 select-none">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="w-9 h-11 flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                      aria-label="Aumentar cantidad"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Add to quote */}
                  <button
                    type="button"
                    onClick={handleAddToQuote}
                    className={`flex-1 h-11 inline-flex items-center justify-center gap-2 rounded-xl font-bold text-sm transition-all shadow-sm cursor-pointer ${
                      addedFeedback
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                        : 'bg-orange-600 hover:bg-orange-700 text-white'
                    }`}
                  >
                    {addedFeedback ? (
                      <>
                        <Check className="w-4 h-4" />
                        ¡Añadido a tu cotización!
                      </>
                    ) : (
                      <>
                        <ClipboardPlus className="w-4 h-4" />
                        Añadir a mi cotización
                      </>
                    )}
                  </button>
                </div>

                {addedFeedback && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      setIsOpen(true);
                    }}
                    className="w-full text-xs font-semibold text-blue-950 hover:text-orange-600 underline underline-offset-2 cursor-pointer"
                  >
                    Ver mi Lista de Cotización ahora
                  </button>
                )}

                {product.datasheet && (
                  <a
                    href={product.datasheet}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-11 inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-blue-950 text-blue-950 hover:text-white border border-slate-300 hover:border-blue-950 rounded-xl font-bold text-sm transition-colors"
                  >
                    <FileDown className="w-4 h-4 text-red-600" />
                    Descargar Ficha Técnica (PDF)
                  </a>
                )}

                <a
                  href={primaryWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white rounded-xl font-bold text-sm transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  Consultar este equipo por WhatsApp
                </a>
                <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-semibold text-slate-500">
                  <span>Otros asesores WhatsApp:</span>
                  {ADDITIONAL_PHONES.map((phone, idx) => (
                    <React.Fragment key={phone.id}>
                      {idx > 0 && <span className="text-slate-300">·</span>}
                      <a
                        href={getWhatsAppUrl(phone.waNumber, whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-[#15803d] hover:text-blue-950 underline underline-offset-2 transition-colors"
                      >
                        {phone.display}
                      </a>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
