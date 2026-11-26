'use client';

import React, { useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ClipboardList,
  MessageCircle,
  Info,
  ArrowRight,
} from 'lucide-react';
import { useQuote, parseProductPrice, formatPEN } from '@/context/QuoteContext';
import {
  PRIMARY_PHONE,
  ADDITIONAL_PHONES,
  getWhatsAppUrl,
} from '@/lib/contact';

export default function QuoteDrawer() {
  const {
    items,
    isOpen,
    setIsOpen,
    updateQuantity,
    removeItem,
    clearQuote,
    totalItems,
    subtotal,
    pricedUnitsCount,
    consultUnitsCount,
    consultProductsCount,
    hasConsultItems,
  } = useQuote();

  // Cerrar con Escape y bloquear scroll del body cuando está abierto
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, setIsOpen]);

  const whatsappMessage = useMemo(() => {
    const lines: string[] = [
      'Hola *Importaciones Vilca S.A.C.*, solicito cotización para los siguientes equipos:',
      '',
    ];

    items.forEach((item, index) => {
      const numericPrice = parseProductPrice(item.product.price);
      const priceDetail =
        numericPrice !== null
          ? `${item.product.price} c/u (Ref: ${formatPEN(numericPrice * item.quantity)})`
          : 'Por cotizar';

      lines.push(
        `${index + 1}. *${item.product.name}* | Marca: ${item.product.brand} | Cant: ${item.quantity} | ${priceDetail}`
      );
    });

    lines.push('');
    lines.push(`*Total de unidades:* ${totalItems}`);

    if (pricedUnitsCount > 0) {
      lines.push(`*Subtotal referencial (equipos con precio):* ${formatPEN(subtotal)}`);
    }

    if (hasConsultItems) {
      lines.push(
        `*Nota:* Incluye ${consultProductsCount} ${consultProductsCount === 1 ? 'producto' : 'productos'} (${consultUnitsCount} ${consultUnitsCount === 1 ? 'unidad' : 'unidades'}) con precio por cotizar.`
      );
    }

    lines.push('');
    lines.push('Quedo atento a su disponibilidad de stock y condiciones. Gracias.');

    return lines.join('\n');
  }, [
    items,
    totalItems,
    subtotal,
    pricedUnitsCount,
    consultProductsCount,
    consultUnitsCount,
    hasConsultItems,
  ]);

  const primaryWhatsappUrl = getWhatsAppUrl(PRIMARY_PHONE.waNumber, whatsappMessage);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-drawer-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity"
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-slate-200 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-slate-950 text-white border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-orange-600/20 border border-orange-500/40 flex items-center justify-center text-orange-400">
              <ClipboardList className="w-5 h-5" />
            </div>
            <div>
              <h2 id="quote-drawer-title" className="text-base font-bold leading-tight">
                Lista de Cotización
              </h2>
              <p className="text-xs text-slate-400">
                {totalItems === 0
                  ? 'Sin equipos seleccionados'
                  : `${totalItems} ${totalItems === 1 ? 'unidad' : 'unidades'} en lista`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Cerrar panel de cotización"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-slate-50">
            <div className="w-16 h-16 rounded-2xl bg-slate-200/80 text-slate-500 flex items-center justify-center mb-4">
              <ClipboardList className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              Tu lista de cotización está vacía
            </h3>
            <p className="text-sm text-slate-600 max-w-xs mb-6 leading-relaxed">
              Agrega videoporteros, cercos eléctricos, alarmas o accesorios del catálogo para solicitar tu cotización directa por WhatsApp.
            </p>
            <Link
              href="/catalogo"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors shadow-sm"
            >
              Ir al Catálogo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <>
            {/* Toolbar */}
            <div className="flex items-center justify-between px-5 py-2.5 bg-slate-50 border-b border-slate-200 text-xs shrink-0">
              <span className="font-semibold text-slate-600">
                {items.length} {items.length === 1 ? 'ítem distinto' : 'ítems distintos'}
              </span>
              <button
                type="button"
                onClick={clearQuote}
                className="text-slate-500 hover:text-red-600 font-medium inline-flex items-center gap-1 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Vaciar lista
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto divide-y divide-slate-200 bg-white">
              {items.map(({ product, quantity }) => {
                const numericPrice = parseProductPrice(product.price);
                const lineSubtotal = numericPrice !== null ? numericPrice * quantity : null;

                return (
                  <div key={product.id} className="p-4 flex gap-3.5 hover:bg-slate-50/70 transition-colors">
                    {/* Thumbnail */}
                    <div className="relative w-18 h-18 rounded-lg border border-slate-200 bg-white shrink-0 overflow-hidden p-1.5">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="72px"
                        className="object-contain p-1"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-blue-900 bg-blue-50 border border-blue-100 px-1.5 py-0.5 rounded mb-1">
                            {product.brand}
                          </span>
                          <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                            {product.name}
                          </h3>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(product.id)}
                          className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors shrink-0 cursor-pointer"
                          aria-label={`Eliminar ${product.name}`}
                          title="Eliminar de la lista"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-3">
                        {/* Quantity controls */}
                        <div className="inline-flex items-center border border-slate-300 rounded-lg bg-white overflow-hidden">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            className="w-7 h-7 flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                            aria-label="Disminuir cantidad"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-9 text-center text-xs font-bold text-slate-900 select-none">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            className="w-7 h-7 flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                            aria-label="Aumentar cantidad"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Price display */}
                        <div className="text-right">
                          {lineSubtotal !== null ? (
                            <>
                              <p className="text-sm font-bold text-slate-900">
                                {formatPEN(lineSubtotal)}
                              </p>
                              <p className="text-[11px] text-slate-500">
                                {product.price} c/u
                              </p>
                            </>
                          ) : (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-200">
                              Por cotizar
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer / Summary */}
            <div className="border-t border-slate-200 bg-slate-50 p-5 space-y-4 shrink-0">
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between text-slate-600">
                  <span>Total de unidades</span>
                  <span className="font-semibold text-slate-900">{totalItems}</span>
                </div>

                {pricedUnitsCount > 0 && (
                  <div className="flex items-center justify-between pt-1 border-t border-slate-200">
                    <span className="font-semibold text-slate-900">
                      Subtotal referencial
                    </span>
                    <span className="text-lg font-extrabold text-blue-950">
                      {formatPEN(subtotal)}
                    </span>
                  </div>
                )}

                {hasConsultItems && (
                  <div className="flex items-start gap-2 rounded-lg bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-900">
                    <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      {pricedUnitsCount > 0 ? (
                        <>
                          Además incluye{' '}
                          <strong>
                            {consultProductsCount}{' '}
                            {consultProductsCount === 1 ? 'producto' : 'productos'}
                          </strong>{' '}
                          ({consultUnitsCount}{' '}
                          {consultUnitsCount === 1 ? 'und.' : 'unds.'}) con precio{' '}
                          <strong>Por cotizar</strong>.
                        </>
                      ) : (
                        <>
                          Todos los productos seleccionados están marcados como{' '}
                          <strong>Por cotizar</strong>. Te enviaremos el precio actualizado por WhatsApp.
                        </>
                      )}
                    </span>
                  </div>
                )}

                <p className="text-[11px] text-slate-500 leading-snug">
                  * Precios referenciales. Consulta descuentos por volumen para instaladores y proyectos.
                </p>
              </div>

              <div className="space-y-2">
                <a
                  href={primaryWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold py-3.5 px-4 rounded-xl text-sm sm:text-base transition-all shadow-md hover:shadow-lg"
                >
                  <MessageCircle className="w-5 h-5" />
                  Solicitar Cotización por WhatsApp
                </a>
                <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-semibold text-slate-600 py-1">
                  <span>O enviar a otro asesor:</span>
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
          </>
        )}
      </aside>
    </div>
  );
}
