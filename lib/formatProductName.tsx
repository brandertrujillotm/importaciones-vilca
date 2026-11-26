import React from 'react';

/**
 * Detecta códigos alfanuméricos de modelo dentro del nombre del producto
 * (ej. KIP-611PG, PE-7853, BCE-2230, KCV-464, MAX1-R1, HR8000PLUS, X-POWER 18, VOX 500, PE-Wifi).
 */
const MODEL_CODE_REGEX =
  /(\b(?:X-POWER\s+\d+|VOX\s+\d+|PE-Wifi)\b|(?<![A-Za-z0-9])[A-Z]{2,}[A-Z0-9]*-[A-Z0-9]*\d[A-Z0-9-]*(?![A-Za-z0-9])|(?<![A-Za-z0-9])[A-Z]{2,}\d{3,}[A-Z0-9]*(?![A-Za-z0-9]))/g;

export interface FormatProductNameOptions {
  size?: 'card' | 'modal';
}

export function formatProductName(
  name: string,
  options: FormatProductNameOptions = {}
): React.ReactNode {
  const { size = 'card' } = options;
  const parts = name.split(MODEL_CODE_REGEX);

  if (parts.length <= 1) {
    return name;
  }

  const badgeClass =
    size === 'modal'
      ? 'inline-flex items-center text-[#1B2A6B] bg-blue-50/90 border border-blue-200/80 px-2.5 py-0.5 rounded-lg font-extrabold text-[0.78em] leading-snug tracking-normal'
      : 'inline-flex items-center text-[#1B2A6B] bg-blue-50/90 border border-blue-200/80 px-1.5 py-0.5 rounded-md font-extrabold text-[0.88em] leading-none tracking-normal';

  return parts.map((part, index) => {
    if (!part) return null;
    const isCode = index % 2 === 1;
    if (isCode) {
      return (
        <span key={index} className={badgeClass}>
          {part}
        </span>
      );
    }

    const trimmed = part.trim();
    if (!trimmed) return null;
    return <span key={index}>{trimmed}</span>;
  });
}

/**
 * Separa un precio en formato 'S/ 480' en símbolo ('S/') y monto ('480')
 * para dar mayor jerarquía visual al número.
 */
export function splitPriceDisplay(
  price: string
): { symbol: string; amount: string } | null {
  const trimmed = price.trim();
  const match = trimmed.match(/^(S\/\.?)\s*(.+)$/i);
  if (!match) return null;
  return {
    symbol: match[1].toUpperCase(),
    amount: match[2].trim(),
  };
}
