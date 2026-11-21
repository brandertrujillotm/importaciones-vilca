'use client';

import React, { Suspense, useMemo, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Search,
  SlidersHorizontal,
  X,
  RotateCcw,
  ArrowUpDown,
  ChevronDown,
  ChevronUp,
  PackageSearch,
} from 'lucide-react';
import { products, type Product } from '@/lib/products';
import { parseProductPrice } from '@/context/QuoteContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import ProductModal from '@/components/ProductModal';

const BRANDS = ['BELCOM', 'KOCOM', 'HAGROY', 'LINSEG'] as const;

type SortOption = 'default' | 'price-asc' | 'price-desc' | 'name-asc';

// Categorías existentes por cada marca (manteniendo el orden natural del catálogo)
const CATEGORIES_BY_BRAND: Record<string, string[]> = BRANDS.reduce(
  (acc, brand) => {
    acc[brand] = Array.from(
      new Set(products.filter((p) => p.brand === brand).map((p) => p.category))
    );
    return acc;
  },
  {} as Record<string, string[]>
);

function getBrandsForCategory(category: string): string[] {
  if (!category) return [];
  return BRANDS.filter((brand) => CATEGORIES_BY_BRAND[brand]?.includes(category));
}

function getDefaultExpandedBrands(brand: string, category: string): string[] {
  if (brand) return [brand];
  if (category) return getBrandsForCategory(category);
  return [];
}

function CatalogoContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const urlQuery = (searchParams.get('q') ?? '').trim();
  const activeBrand = (searchParams.get('brand') ?? '').trim();
  const activeCategory = (searchParams.get('category') ?? '').trim();

  // Estado del buscador conectado en tiempo real y sincronizado con ?q=
  const [searchInput, setSearchInput] = useState(urlQuery);
  const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);
  const [lastPushedQuery, setLastPushedQuery] = useState<string | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  if (urlQuery !== prevUrlQuery) {
    setPrevUrlQuery(urlQuery);
    if (urlQuery !== lastPushedQuery) {
      setSearchInput(urlQuery);
    }
  }

  const activeQuery = searchInput.trim();

  // Estado del árbol de marcas desplegadas, sincronizado con ?brand= y ?category=
  const urlFilterKey = `${activeBrand}|${activeCategory}`;
  const [prevUrlFilterKey, setPrevUrlFilterKey] = useState(urlFilterKey);
  const [expandedBrands, setExpandedBrands] = useState<string[]>(() =>
    getDefaultExpandedBrands(activeBrand, activeCategory)
  );

  if (urlFilterKey !== prevUrlFilterKey) {
    setPrevUrlFilterKey(urlFilterKey);
    setExpandedBrands(getDefaultExpandedBrands(activeBrand, activeCategory));
  }

  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const updateFilters = (updates: {
    q?: string | null;
    brand?: string | null;
    category?: string | null;
  }) => {
    const params = new URLSearchParams(searchParams.toString());

    const applyParam = (key: string, value: string | null | undefined) => {
      if (value === undefined) return;
      const trimmed = value?.trim() ?? '';
      if (trimmed) {
        params.set(key, trimmed);
      } else {
        params.delete(key);
      }
    };

    applyParam('q', updates.q);
    applyParam('brand', updates.brand);
    applyParam('category', updates.category);

    const qs = params.toString();
    router.replace(qs ? `/catalogo?${qs}` : '/catalogo', { scroll: false });
  };

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    const trimmed = value.trim();
    debounceRef.current = setTimeout(() => {
      setLastPushedQuery(trimmed);
      updateFilters({ q: trimmed || null });
    }, 220);
  };

  const handleClearSearch = () => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    setSearchInput('');
    setLastPushedQuery('');
    updateFilters({ q: null });
  };

  const clearAllFilters = () => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    setSearchInput('');
    setLastPushedQuery('');
    setSortBy('default');
    setExpandedBrands([]);
    router.replace('/catalogo', { scroll: false });
  };

  const handleSelectAllBrands = () => {
    setExpandedBrands([]);
    updateFilters({ brand: null, category: null });
  };

  const handleBrandClick = (brand: string) => {
    const isSelected = activeBrand === brand;
    const isExpanded = expandedBrands.includes(brand);

    if (!isSelected) {
      // Seleccionar nueva marca, contraer la anterior y limpiar categoría previa
      setExpandedBrands([brand]);
      updateFilters({ brand, category: null });
      return;
    }

    // Si ya está seleccionada esa marca y tenía una línea activa, volver a ver todos los productos de la marca
    if (activeCategory) {
      setExpandedBrands([brand]);
      updateFilters({ brand, category: null });
      return;
    }

    // Si ya mostraba toda la marca, alternar despliegue/contracción
    setExpandedBrands(isExpanded ? [] : [brand]);
  };

  const handleChevronToggle = (e: React.MouseEvent, brand: string) => {
    e.stopPropagation();
    setExpandedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [brand]
    );
  };

  const handleCategoryClick = (brand: string, category: string) => {
    const isExactActive = activeBrand === brand && activeCategory === category;
    setExpandedBrands([brand]);
    if (isExactActive) {
      updateFilters({ brand, category: null });
    } else {
      updateFilters({ brand, category });
    }
  };

  const matchesSearchQuery = (product: Product, query: string) => {
    if (!query) return true;
    const q = query.toLowerCase();
    const specsMatch = product.specs?.some((s) => s.toLowerCase().includes(q)) ?? false;
    return (
      product.name.toLowerCase().includes(q) ||
      product.brand.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q) ||
      product.description.toLowerCase().includes(q) ||
      specsMatch
    );
  };

  // Contadores por marca y por línea dentro de cada marca (respetando la búsqueda activa)
  const { totalMatchingQuery, brandTotals, brandCategoryCounts } = useMemo(() => {
    const totals: Record<string, number> = {};
    const perBrandCat: Record<string, Record<string, number>> = {};

    for (const brand of BRANDS) {
      totals[brand] = 0;
      perBrandCat[brand] = {};
      for (const cat of CATEGORIES_BY_BRAND[brand] ?? []) {
        perBrandCat[brand][cat] = 0;
      }
    }

    let totalAll = 0;
    for (const product of products) {
      if (!matchesSearchQuery(product, activeQuery)) continue;
      totalAll += 1;
      if (product.brand in totals) {
        totals[product.brand] += 1;
        perBrandCat[product.brand][product.category] =
          (perBrandCat[product.brand][product.category] ?? 0) + 1;
      }
    }

    return {
      totalMatchingQuery: totalAll,
      brandTotals: totals,
      brandCategoryCounts: perBrandCat,
    };
  }, [activeQuery]);

  // Lista filtrada y ordenada
  const filteredAndSortedProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const okBrand = !activeBrand || product.brand === activeBrand;
      const okCategory = !activeCategory || product.category === activeCategory;
      const okQuery = matchesSearchQuery(product, activeQuery);
      return okBrand && okCategory && okQuery;
    });

    if (sortBy === 'default') return filtered;

    return [...filtered].sort((a, b) => {
      if (sortBy === 'name-asc') {
        return a.name.localeCompare(b.name, 'es', { sensitivity: 'base' });
      }

      const priceA = parseProductPrice(a.price);
      const priceB = parseProductPrice(b.price);

      // Dejar siempre los productos "Consultar" (null) al final
      if (priceA === null && priceB === null) return a.id - b.id;
      if (priceA === null) return 1;
      if (priceB === null) return -1;

      return sortBy === 'price-asc' ? priceA - priceB : priceB - priceA;
    });
  }, [activeBrand, activeCategory, activeQuery, sortBy]);

  const activeFiltersCount =
    (activeBrand ? 1 : 0) + (activeCategory ? 1 : 0) + (activeQuery ? 1 : 0);

  const renderSidebarFilters = () => (
    <div className="space-y-3">
      {/* Título fijo MARCAS */}
      <div className="flex items-center justify-between pb-2.5 border-b border-slate-200">
        <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
          MARCAS
        </h2>
        {activeFiltersCount > 0 && (
          <span className="text-[11px] font-bold text-orange-600">
            {activeFiltersCount} activo{activeFiltersCount > 1 ? 's' : ''}
          </span>
        )}
      </div>

      {/* Lista vertical siempre desplegada */}
      <ul className="space-y-1.5">
        {/* Opción: Todas las marcas */}
        <li>
          <button
            type="button"
            onClick={handleSelectAllBrands}
            className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-sm text-left transition-colors cursor-pointer ${
              !activeBrand && !activeCategory
                ? 'bg-blue-950 text-white font-bold shadow-2xs'
                : 'bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-blue-950 font-semibold border border-slate-200/80'
            }`}
          >
            <span>Todas las marcas</span>
            <span
              className={`text-xs tabular-nums shrink-0 ${
                !activeBrand && !activeCategory ? 'text-orange-300 font-bold' : 'text-slate-500'
              }`}
            >
              ({totalMatchingQuery})
            </span>
          </button>
        </li>

        {/* Árbol por Marca -> Líneas */}
        {BRANDS.map((brand) => {
          const isBrandSelected = activeBrand === brand;
          const isExpanded = expandedBrands.includes(brand);
          const brandTotal = brandTotals[brand] ?? 0;
          const brandLines = (CATEGORIES_BY_BRAND[brand] ?? []).filter((cat) => {
            const c = brandCategoryCounts[brand]?.[cat] ?? 0;
            return c > 0 || (activeCategory === cat && (!activeBrand || isBrandSelected));
          });

          const hasActiveLineInside =
            Boolean(activeCategory) &&
            (isBrandSelected || (!activeBrand && brandLines.includes(activeCategory)));

          return (
            <li
              key={brand}
              className={`rounded-lg border transition-colors overflow-hidden ${
                isBrandSelected
                  ? 'border-blue-950/30 bg-blue-950/[0.02]'
                  : 'border-slate-200/90 bg-white'
              }`}
            >
              {/* Fila de Marca */}
              <div
                className={`flex items-center transition-colors ${
                  isBrandSelected
                    ? 'bg-blue-950 text-white'
                    : 'text-slate-800 hover:bg-slate-50'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleBrandClick(brand)}
                  className="flex-1 min-w-0 flex items-center justify-between gap-2 px-3 py-2.5 text-sm text-left cursor-pointer focus:outline-none"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span
                      className={`truncate ${
                        isBrandSelected ? 'font-extrabold' : 'font-bold'
                      }`}
                    >
                      {brand}
                    </span>
                    {hasActiveLineInside && !isExpanded && (
                      <span
                        className="w-2 h-2 rounded-full bg-orange-500 shrink-0"
                        title={`Línea activa: ${activeCategory}`}
                        aria-hidden="true"
                      />
                    )}
                  </span>
                  <span
                    className={`text-xs tabular-nums shrink-0 ${
                      isBrandSelected ? 'text-orange-300 font-bold' : 'text-slate-400 font-semibold'
                    }`}
                  >
                    ({brandTotal})
                  </span>
                </button>

                <button
                  type="button"
                  onClick={(e) => handleChevronToggle(e, brand)}
                  aria-expanded={isExpanded}
                  aria-label={
                    isExpanded ? `Contraer líneas de ${brand}` : `Desplegar líneas de ${brand}`
                  }
                  className={`px-2.5 py-2.5 transition-colors cursor-pointer shrink-0 border-l ${
                    isBrandSelected
                      ? 'border-white/15 text-slate-200 hover:text-white hover:bg-white/10'
                      : 'border-slate-100 text-slate-400 hover:text-blue-950 hover:bg-slate-100'
                  }`}
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>

              {/* Sub-listado desplegable de Líneas de esta Marca */}
              <div
                className={`grid transition-all duration-200 ease-out ${
                  isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <ul className="py-1.5 px-2 space-y-0.5 border-t border-slate-200/80 bg-slate-50/70">
                    {/* Ver todas las líneas de esta marca */}
                    <li>
                      <button
                        type="button"
                        onClick={() => {
                          setExpandedBrands([brand]);
                          updateFilters({ brand, category: null });
                        }}
                        className={`w-full flex items-center justify-between gap-2 pl-3 pr-2.5 py-1.5 rounded-md text-xs text-left transition-colors cursor-pointer ${
                          isBrandSelected && !activeCategory
                            ? 'bg-orange-100/90 text-orange-800 font-bold border-l-2 border-l-orange-600'
                            : 'text-slate-600 hover:bg-white hover:text-blue-950 font-medium border-l-2 border-l-transparent'
                        }`}
                      >
                        <span>Todas las líneas</span>
                        <span
                          className={`tabular-nums shrink-0 ${
                            isBrandSelected && !activeCategory
                              ? 'font-bold text-orange-700'
                              : 'text-slate-400'
                          }`}
                        >
                          ({brandTotal})
                        </span>
                      </button>
                    </li>

                    {brandLines.map((category) => {
                      const count = brandCategoryCounts[brand]?.[category] ?? 0;
                      const isLineActive =
                        activeCategory === category &&
                        (isBrandSelected || !activeBrand);

                      return (
                        <li key={category}>
                          <button
                            type="button"
                            onClick={() => handleCategoryClick(brand, category)}
                            className={`w-full flex items-center justify-between gap-2 pl-3 pr-2.5 py-1.5 rounded-md text-xs text-left transition-colors cursor-pointer ${
                              isLineActive
                                ? 'bg-orange-600 text-white font-bold shadow-2xs'
                                : 'text-slate-700 hover:bg-white hover:text-blue-950 font-medium'
                            }`}
                          >
                            <span className="truncate">{category}</span>
                            <span
                              className={`tabular-nums shrink-0 ${
                                isLineActive ? 'text-orange-100 font-bold' : 'text-slate-400'
                              }`}
                            >
                              ({count})
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Botón limpiar filtros cuando haya alguno activo */}
      {activeFiltersCount > 0 && (
        <div className="pt-2">
          <button
            type="button"
            onClick={clearAllFilters}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Limpiar filtros
          </button>
        </div>
      )}
    </div>
  );

  return (
    <main className="flex-grow pt-6 sm:pt-8 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Buscador elegante centrado encima de filtros y productos */}
        <div className="max-w-xl mx-auto mb-6 sm:mb-8">
          <div className="relative flex items-center">
            <Search
              className="w-5 h-5 text-slate-400 absolute left-4 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Buscar en catálogo (equipo, modelo o marca)..."
              aria-label="Buscar en catálogo (equipo, modelo o marca)"
              className="w-full pl-12 pr-11 py-3.5 bg-white border border-slate-300 rounded-xl text-sm sm:text-base text-slate-900 placeholder:text-slate-400 shadow-xs focus:outline-none focus:border-blue-950 focus:ring-2 focus:ring-blue-950/15 transition-all"
            />
            {searchInput && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="absolute right-3 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="Limpiar búsqueda"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Botón colapsable de filtros en móvil */}
        <div className="lg:hidden mb-5">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className="w-full flex items-center justify-between px-4 py-3 bg-white border border-slate-200 rounded-xl shadow-xs text-sm font-bold text-blue-950 cursor-pointer"
            aria-expanded={mobileFiltersOpen}
          >
            <span className="inline-flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-orange-600" />
              Filtrar por Marcas y Líneas
              {activeFiltersCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-orange-600 text-white text-xs font-bold">
                  {activeFiltersCount}
                </span>
              )}
            </span>
            {mobileFiltersOpen ? (
              <ChevronUp className="w-4 h-4 text-slate-500" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-500" />
            )}
          </button>

          {mobileFiltersOpen && (
            <div className="mt-3 pl-4 pr-2.5 py-4 bg-white border border-slate-200 rounded-xl shadow-sm max-h-[70vh] overflow-y-auto overscroll-contain [scrollbar-width:thin] [scrollbar-color:#cbd5e1_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-300 hover:[&::-webkit-scrollbar-thumb]:bg-slate-400">
              <div className="pr-1.5">{renderSidebarFilters()}</div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar Izquierdo (Desktop) con scroll independiente */}
          <aside className="hidden lg:block lg:col-span-3 bg-white border border-slate-200 rounded-xl pl-5 pr-3 py-4 shadow-xs sticky top-40 max-h-[calc(100vh-11rem)] overflow-y-auto overscroll-contain [scrollbar-width:thin] [scrollbar-color:#cbd5e1_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-300 hover:[&::-webkit-scrollbar-thumb]:bg-slate-400">
            <div className="pr-1.5">{renderSidebarFilters()}</div>
          </aside>

          {/* Columna Derecha: Barra superior + Grilla */}
          <div className="lg:col-span-9 space-y-5">
            {/* Barra superior de resultados y orden */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-sm text-slate-600">
                  Mostrando{' '}
                  <span className="font-extrabold text-blue-950">
                    {filteredAndSortedProducts.length}
                  </span>{' '}
                  de <span className="font-bold text-slate-900">{products.length}</span>{' '}
                  productos
                </p>

                <div className="flex items-center gap-2">
                  <ArrowUpDown className="w-4 h-4 text-slate-400 shrink-0" />
                  <label htmlFor="catalog-sort" className="text-xs font-semibold text-slate-500">
                    Ordenar:
                  </label>
                  <select
                    id="catalog-sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="text-sm font-medium text-slate-800 bg-slate-50 border border-slate-300 rounded-lg px-3 py-1.5 focus:outline-none focus:border-blue-950 focus:bg-white cursor-pointer"
                  >
                    <option value="default">Por defecto</option>
                    <option value="price-asc">Precio: menor a mayor</option>
                    <option value="price-desc">Precio: mayor a menor</option>
                    <option value="name-asc">Nombre A–Z</option>
                  </select>
                </div>
              </div>

              {/* Chips de filtros activos */}
              {activeFiltersCount > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
                  <span className="text-xs font-semibold text-slate-400 mr-1">
                    Filtros activos:
                  </span>

                  {activeBrand && (
                    <button
                      type="button"
                      onClick={() => updateFilters({ brand: null })}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-950 text-white hover:bg-blue-900 transition-colors cursor-pointer"
                    >
                      Marca: {activeBrand}
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}

                  {activeCategory && (
                    <button
                      type="button"
                      onClick={() => updateFilters({ category: null })}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-orange-600 text-white hover:bg-orange-700 transition-colors cursor-pointer"
                    >
                      Línea: {activeCategory}
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}

                  {activeQuery && (
                    <button
                      type="button"
                      onClick={handleClearSearch}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-800 text-white hover:bg-slate-700 transition-colors cursor-pointer"
                    >
                      Búsqueda: &ldquo;{activeQuery}&rdquo;
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="ml-auto text-xs font-semibold text-orange-600 hover:text-orange-700 underline underline-offset-2 cursor-pointer"
                  >
                    Limpiar todo
                  </button>
                </div>
              )}
            </div>

            {/* Grilla de Productos */}
            {filteredAndSortedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAndSortedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onViewDetails={setSelectedProduct}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-xl py-16 px-6 text-center shadow-xs">
                <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
                  <PackageSearch className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  No se encontraron equipos con esos filtros
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto mb-6">
                  Prueba limpiando los filtros seleccionados o buscando por otro código de modelo o marca.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-bold px-5 py-2.5 rounded-lg text-sm transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Ver todo el catálogo ({products.length})
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal de Ficha Técnica */}
      <ProductModal
        key={selectedProduct?.id ?? 'closed'}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </main>
  );
}

function CatalogoFallback() {
  return (
    <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
      <div className="max-w-xl mx-auto h-12 bg-white border border-slate-200 rounded-xl animate-pulse mb-8" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="hidden lg:block lg:col-span-3 h-72 bg-white border border-slate-200 rounded-xl animate-pulse" />
        <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-96 bg-white border border-slate-200 rounded-xl animate-pulse"
            />
          ))}
        </div>
      </div>
    </main>
  );
}

export default function CatalogoPage() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
      <Header />
      <Suspense fallback={<CatalogoFallback />}>
        <CatalogoContent />
      </Suspense>
      <Footer />
    </div>
  );
}
