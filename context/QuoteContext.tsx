'use client';

import React, {
  createContext,
  useContext,
  useState,
  useMemo,
  useCallback,
  useSyncExternalStore,
} from 'react';
import type { Product } from '@/lib/products';

export interface QuoteItem {
  product: Product;
  quantity: number;
}

interface QuoteContextValue {
  items: QuoteItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, qty: number) => void;
  clearQuote: () => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  totalItems: number;
  subtotal: number;
  pricedUnitsCount: number;
  consultUnitsCount: number;
  consultProductsCount: number;
  hasConsultItems: boolean;
}

const STORAGE_KEY = 'importaciones-vilca-quote-v1';
const EMPTY_ITEMS: QuoteItem[] = [];

let cachedRaw: string | null | undefined = undefined;
let cachedItems: QuoteItem[] = EMPTY_ITEMS;
let storageUnavailable = false;
const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((listener) => listener());
}

function parseStoredItems(raw: string | null): QuoteItem[] {
  if (!raw) return EMPTY_ITEMS;
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY_ITEMS;
    return parsed.filter(
      (entry): entry is QuoteItem =>
        Boolean(entry) &&
        typeof entry === 'object' &&
        Boolean(entry.product) &&
        typeof entry.product.id === 'number' &&
        typeof entry.product.name === 'string' &&
        typeof entry.quantity === 'number' &&
        entry.quantity > 0
    );
  } catch {
    return EMPTY_ITEMS;
  }
}

function getSnapshot(): QuoteItem[] {
  if (typeof window === 'undefined' || storageUnavailable) {
    return cachedItems;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedItems = parseStoredItems(raw);
    }
    return cachedItems;
  } catch {
    storageUnavailable = true;
    return cachedItems;
  }
}

function getServerSnapshot(): QuoteItem[] {
  return EMPTY_ITEMS;
}

function subscribe(callback: () => void): () => void {
  listeners.add(callback);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      callback();
    }
  };
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', handleStorage);
  }
  return () => {
    listeners.delete(callback);
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', handleStorage);
    }
  };
}

function writeItems(updater: (prev: QuoteItem[]) => QuoteItem[]) {
  const current = getSnapshot();
  const nextItems = updater(current);
  const serialized = JSON.stringify(nextItems);
  cachedRaw = serialized;
  cachedItems = nextItems;

  if (typeof window !== 'undefined' && !storageUnavailable) {
    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
    } catch {
      storageUnavailable = true;
    }
  }
  emitChange();
}

/**
 * Parsea un precio en formato string de lib/products.ts (ej. 'S/ 480', 'S/ 1,290.50' o 'Consultar').
 * Devuelve el número si existe un precio válido, o null si es 'Consultar' / no numérico.
 */
export function parseProductPrice(price: string): number | null {
  if (!price) return null;
  const trimmed = price.trim();
  if (/consultar/i.test(trimmed)) return null;

  const cleaned = trimmed.replace(/[^0-9.,]/g, '');
  if (!cleaned) return null;

  let normalized = cleaned;
  if (cleaned.includes(',') && cleaned.includes('.')) {
    normalized = cleaned.replace(/,/g, '');
  } else if (cleaned.includes(',')) {
    const parts = cleaned.split(',');
    normalized =
      parts[parts.length - 1].length === 3
        ? cleaned.replace(/,/g, '')
        : cleaned.replace(',', '.');
  }

  const parsed = Number.parseFloat(normalized);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

export function formatPEN(amount: number): string {
  return `S/ ${amount.toLocaleString('es-PE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

const QuoteContext = createContext<QuoteContextValue | undefined>(undefined);

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [isOpen, setIsOpen] = useState(false);

  const addItem = useCallback((product: Product, quantity = 1) => {
    const safeQty = Math.max(1, Math.floor(quantity));
    writeItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex !== -1) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, product, quantity: item.quantity + safeQty }
            : item
        );
      }
      return [...prev, { product, quantity: safeQty }];
    });
  }, []);

  const removeItem = useCallback((id: number) => {
    writeItems((prev) => prev.filter((item) => item.product.id !== id));
  }, []);

  const updateQuantity = useCallback((id: number, qty: number) => {
    const safeQty = Math.floor(qty);
    if (safeQty <= 0) {
      writeItems((prev) => prev.filter((item) => item.product.id !== id));
      return;
    }
    writeItems((prev) =>
      prev.map((item) =>
        item.product.id === id ? { ...item, quantity: safeQty } : item
      )
    );
  }, []);

  const clearQuote = useCallback(() => {
    writeItems(() => EMPTY_ITEMS);
  }, []);

  const totals = useMemo(() => {
    let totalItems = 0;
    let subtotal = 0;
    let pricedUnitsCount = 0;
    let consultUnitsCount = 0;
    let consultProductsCount = 0;

    for (const item of items) {
      totalItems += item.quantity;
      const numericPrice = parseProductPrice(item.product.price);
      if (numericPrice !== null) {
        subtotal += numericPrice * item.quantity;
        pricedUnitsCount += item.quantity;
      } else {
        consultUnitsCount += item.quantity;
        consultProductsCount += 1;
      }
    }

    return {
      totalItems,
      subtotal,
      pricedUnitsCount,
      consultUnitsCount,
      consultProductsCount,
      hasConsultItems: consultProductsCount > 0,
    };
  }, [items]);

  const value = useMemo<QuoteContextValue>(
    () => ({
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearQuote,
      isOpen,
      setIsOpen,
      ...totals,
    }),
    [items, addItem, removeItem, updateQuantity, clearQuote, isOpen, totals]
  );

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}

export function useQuote(): QuoteContextValue {
  const context = useContext(QuoteContext);
  if (!context) {
    throw new Error('useQuote debe utilizarse dentro de un QuoteProvider');
  }
  return context;
}
