'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { MessageCircle, Search, Download, RotateCcw, CheckCircle2 } from 'lucide-react';
import { products } from '@/lib/products';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function CatalogoPage() {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [activeBrand, setActiveBrand] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});
  const whatsappNumber = '51930633732';

  const getWhatsAppLink = (productName: string, productPrice: string) => {
    const message = `Hola Importaciones Vilca, deseo información del ${productName} de ${productPrice}`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  const toggleCard = (id: number) => {
    setFlippedCards(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const getCategoriesForBrand = (brand: string) => {
    switch (brand) {
      case 'BELCOM':
        return ['Todos', 'Linea Casa-Audio', 'Linea Casa-Video', 'Linea Edificio-Audio', 'Linea Edificio-Video', 'Línea Oficina', 'Línea Hotelería', 'Accesorios'];
      case 'KOCOM':
        return ['Todos', 'Linea Edificio-Audio', 'Linea Edificio-Video', 'Línea Oficina', 'Línea Hotelería', 'Conserjería'];
      case 'HAGROY':
      case 'LINSEG':
        return ['Todos', 'Cercos', 'Alarmas', 'Accesorios'];
      default:
        return [];
    }
  };

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = activeCategory === 'Todos' || product.category === activeCategory;
      const matchesBrand = activeBrand === 'Todos' || product.brand === activeBrand;
      
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = 
        product.name.toLowerCase().includes(searchLower) || 
        product.brand.toLowerCase().includes(searchLower) ||
        product.description.toLowerCase().includes(searchLower);

      return matchesCategory && matchesBrand && matchesSearch;
    });
  }, [activeCategory, activeBrand, searchQuery]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-blue-50 font-sans text-blue-950 flex flex-col">
      <Header />

      <main className="flex-grow py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-blue-950 mb-4">Catálogo de Productos</h1>
            <div className="w-24 h-1.5 bg-orange-600 mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-blue-900">
              Encuentra los mejores equipos de seguridad electrónica.
            </p>
          </div>

          {/* PDF Download Button */}
          <div className="flex justify-center mb-10">
            <a
              href="/catalogo.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-blue-900 border-2 border-blue-300 hover:bg-blue-800 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              <Download className="w-6 h-6" />
              📥 Descargar Catálogo Completo (PDF)
            </a>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-10 relative">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-blue-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-12 pr-4 py-4 bg-white/80 backdrop-blur-sm border border-blue-950/20 rounded-2xl text-blue-950 placeholder-blue-900/50 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent shadow-sm transition-all text-lg"
                placeholder="Buscar por modelo, nombre o marca..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Filter Tabs - Brands (Row 1) */}
          <div className={`flex overflow-x-auto pb-4 gap-3 justify-start md:justify-center snap-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] ${activeBrand === 'Todos' ? 'mb-10' : 'mb-4'}`}>
            {['Todos', 'BELCOM', 'KOCOM', 'HAGROY', 'LINSEG'].map((brand) => (
              <button
                key={brand}
                onClick={() => {
                  setActiveBrand(brand);
                  setActiveCategory('Todos'); // Reset category when brand changes
                }}
                className={`whitespace-nowrap px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 snap-center ${
                  activeBrand === brand
                    ? 'bg-orange-600 text-white shadow-md shadow-orange-600/30'
                    : 'bg-white/80 backdrop-blur-sm text-blue-900 border border-blue-950/20 hover:border-orange-500/50 hover:text-orange-600 hover:bg-white'
                }`}
              >
                {brand}
              </button>
            ))}
          </div>

          {/* Filter Tabs - Categories (Row 2) */}
          {activeBrand !== 'Todos' && (
            <div className="flex overflow-x-auto pb-4 mb-10 gap-3 justify-start md:justify-center snap-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {getCategoriesForBrand(activeBrand).map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`whitespace-nowrap px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 snap-center ${
                    activeCategory === category
                      ? 'bg-blue-950 text-white shadow-md shadow-blue-950/30'
                      : 'bg-white/80 backdrop-blur-sm text-blue-900 border border-blue-950/20 hover:border-blue-950/40 hover:text-blue-950 hover:bg-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          )}

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 perspective-1000">
              {filteredProducts.map((product) => (
                <div 
                  key={product.id} 
                  className="group min-h-[420px] h-[480px] perspective-1000 cursor-pointer"
                  onClick={() => toggleCard(product.id)}
                >
                  <div className={`relative w-full h-full transition-all duration-700 preserve-3d shadow-sm hover:shadow-2xl rounded-2xl ${flippedCards[product.id] ? 'rotate-y-180 -translate-y-2' : ''}`}>
                    
                    {/* FRONT OF CARD */}
                    <div className="absolute inset-0 backface-hidden bg-white/60 backdrop-blur-md rounded-2xl border border-blue-950/20 flex flex-col overflow-hidden shadow-lg">
                      <div className="relative aspect-video w-full bg-white/50 flex items-center justify-center overflow-hidden shrink-0">
                        <Image 
                          src={product.image} 
                          alt={product.name} 
                          fill
                          className="w-full h-full object-contain p-4 scale-110 transform transition-transform duration-700 group-hover:scale-125"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="p-6 flex flex-col flex-grow items-center text-center justify-center bg-transparent">
                        <h3 className="text-xl font-bold text-blue-950 mb-2 line-clamp-2">{product.name}</h3>
                        <p className="text-blue-900/70 text-sm mb-4">Haz clic para ver detalles</p>
                        <div className="bg-gradient-to-r from-orange-600 to-amber-500 text-white font-bold text-md px-6 py-2 rounded-full shadow-md">
                          {product.price}
                        </div>
                      </div>
                    </div>

                    {/* BACK OF CARD */}
                    <div className={`absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-blue-950 to-blue-900 rounded-2xl p-6 sm:p-8 flex flex-col h-full justify-between text-white overflow-hidden shadow-2xl`}>
                      
                      {/* Contenedor Superior: Título y Especificaciones */}
                      <div className="flex flex-col overflow-hidden mb-4">
                        <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 text-center border-b border-white/20 pb-4 shrink-0">{product.name}</h3>
                        
                        <div className="max-h-48 overflow-y-auto pr-2 pb-2 scrollbar-thin scrollbar-thumb-white/30 scrollbar-track-transparent">
                          <ul className="space-y-3 sm:space-y-4">
                            {product.specs?.map((spec, index) => (
                              <li key={index} className="text-sm sm:text-base text-white flex items-start gap-3">
                                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-white flex-shrink-0 mt-1.5"></span>
                                <span className="leading-tight">{spec}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Contenedor Inferior: Botón WhatsApp */}
                      <div className="mt-auto shrink-0 pt-2 border-t border-white/20">
                        <a 
                          href={getWhatsAppLink(product.name, product.price)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebd5a] text-white py-3 px-4 rounded-xl font-bold text-base sm:text-lg transition-all duration-300 shadow-lg hover:shadow-[#25D366]/30 hover:-translate-y-1"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                          Consultar stock
                        </a>
                      </div>
                    </div>
                    
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <Search className="w-16 h-16 text-blue-950/30 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-blue-950 mb-2">No se encontraron productos</h3>
              <p className="text-blue-900/70">Intenta buscar con otros términos o cambia los filtros.</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
