'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, MapPin, ShieldCheck, MessageCircle, ChevronRight, Lock, Video } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { products } from '@/lib/products';

export default function LandingPage() {
  const whatsappNumber = '51930633732';

  const getWhatsAppLink = (productName: string, productPrice: string) => {
    const message = `Hola, deseo información del ${productName} que vi en su web por ${productPrice}`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Header />

      {/* Hero Section */}
      <section id="inicio" className="relative bg-gradient-to-r from-blue-950 via-blue-900 to-slate-900 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-600/20 border border-orange-500/30 text-orange-400 font-medium text-sm mb-6 animate-fade-in-up">
              <ShieldCheck className="w-4 h-4" />
              <span>Importadores Directos</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6 animate-fade-in-up">
              Seguridad y Tecnología al <span className="text-orange-500">Mejor Precio</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed animate-fade-in-up-delay-1">
              Somos importadores directos de las mejores marcas en seguridad electrónica: <strong className="text-white">BELCOM, KOCOM, COMMAX y EFRMAX</strong>. Calidad garantizada para tu hogar o negocio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up-delay-2">
              <a 
                href="#catalogo-mvp" 
                className="inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-lg shadow-orange-600/30 animate-pulse-soft"
              >
                VER CATÁLOGO COMPLETO
                <ChevronRight className="w-5 h-5" />
              </a>
              <a 
                href="#ubicacion" 
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-lg font-bold text-lg transition-all backdrop-blur-sm"
              >
                Visítanos
                <MapPin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        {/* Brand Bar replaced by Carousel below */}
      </section>

      {/* Brand Carousel Section */}
      <section className="py-8 bg-white border-b border-slate-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
          <p className="text-center text-sm font-bold text-slate-400 uppercase tracking-widest">Marcas que confían en nosotros</p>
        </div>
        <div className="bg-white overflow-hidden whitespace-nowrap py-4 relative">
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-white to-transparent z-10"></div>
          <div className="inline-block animate-marquee-slow">
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i} className="inline-flex items-center">
                {['BELCOM', 'KOCOM', 'COMMAX', 'EFRMAX', 'HAGROY', 'LINSEG'].map((brand) => (
                  <span key={brand} className="text-slate-300 font-black text-3xl md:text-4xl tracking-widest mx-8 md:mx-16 hover:text-slate-400 transition-colors cursor-default">
                    {brand}
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Líneas de Negocio Section (Portadas Estáticas) */}
      <section id="lineas-de-negocio" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Explora Nuestras Líneas de Negocio</h2>
            <div className="w-24 h-1.5 bg-orange-600 mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-slate-600">
              Soluciones integrales de seguridad electrónica para cada necesidad.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: Videoporteros */}
            <Link href="/catalogo" className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-96 flex flex-col justify-end hover:-translate-y-2 animate-fade-in-up">
              <Image 
                src="https://i.postimg.cc/zfZSR9GP/lucid-origin-a-Cinematic-high-end.jpg" 
                alt="Videoporteros e Intercomunicadores" 
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent group-hover:via-slate-900/50 transition-colors duration-500"></div>
              <div className="relative p-6 sm:p-8 z-10 flex flex-col justify-end h-full">
                <h3 className="text-2xl font-bold text-white mb-2 drop-shadow-md">Videoporteros e Intercomunicadores</h3>
                <p className="text-slate-300 mb-6 line-clamp-2">Controla el acceso a tu propiedad con la mejor tecnología visual y de audio.</p>
                <div className="mt-auto">
                  <span className="inline-flex items-center justify-center bg-slate-900 text-white font-bold py-3.5 px-6 rounded-xl transition-all border border-orange-500 hover:shadow-[0_0_15px_rgba(249,115,22,0.5)] w-full sm:w-max">
                    VER CATÁLOGO COMPLETO <ChevronRight className="w-5 h-5 ml-1" />
                  </span>
                </div>
              </div>
            </Link>

            {/* Card 2: Cercos Eléctricos */}
            <Link href="/catalogo" className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-96 flex flex-col justify-end hover:-translate-y-2 animate-fade-in-up-delay-1">
              <Image 
                src="https://i.postimg.cc/VkcFVdxm/lucid-origin-a-Dramatically-lit-n.jpg" 
                alt="Cercos Eléctricos" 
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent group-hover:via-slate-900/50 transition-colors duration-500"></div>
              <div className="relative p-6 sm:p-8 z-10 flex flex-col justify-end h-full">
                <h3 className="text-2xl font-bold text-white mb-2 drop-shadow-md">Cercos Eléctricos</h3>
                <p className="text-slate-300 mb-6 line-clamp-2">Protección perimetral disuasiva y efectiva para hogares y empresas.</p>
                <div className="mt-auto">
                  <span className="inline-flex items-center justify-center bg-slate-900 text-white font-bold py-3.5 px-6 rounded-xl transition-all border border-orange-500 hover:shadow-[0_0_15px_rgba(249,115,22,0.5)] w-full sm:w-max">
                    VER CATÁLOGO COMPLETO <ChevronRight className="w-5 h-5 ml-1" />
                  </span>
                </div>
              </div>
            </Link>

            {/* Card 3: Alarmas Comunitarias */}
            <Link href="/catalogo" className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-96 flex flex-col justify-end hover:-translate-y-2 animate-fade-in-up-delay-2">
              <Image 
                src="https://i.postimg.cc/RC7hThLW/lucid-origin-a-Cinematic-stylized.jpg" 
                alt="Alarmas Comunitarias" 
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent group-hover:via-slate-900/50 transition-colors duration-500"></div>
              <div className="relative p-6 sm:p-8 z-10 flex flex-col justify-end h-full">
                <h3 className="text-2xl font-bold text-white mb-2 drop-shadow-md">Alarmas Comunitarias</h3>
                <p className="text-slate-300 mb-6 line-clamp-2">Sistemas de alerta vecinal para mantener tu comunidad segura y conectada.</p>
                <div className="mt-auto">
                  <span className="inline-flex items-center justify-center bg-slate-900 text-white font-bold py-3.5 px-6 rounded-xl transition-all border border-orange-500 hover:shadow-[0_0_15px_rgba(249,115,22,0.5)] w-full sm:w-max">
                    VER CATÁLOGO COMPLETO <ChevronRight className="w-5 h-5 ml-1" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>


      {/* Features Section */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {/* Card 1 */}
            <div className="group p-8 rounded-2xl bg-white transition-all duration-300 ease-in-out hover:-translate-y-2 hover:scale-105 hover:shadow-2xl border border-transparent hover:border-slate-100 cursor-default">
              <div className="w-16 h-16 bg-orange-50 group-hover:bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-orange-600 group-hover:text-orange-700 transition-colors duration-300 animate-float">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Garantía Asegurada</h3>
              <p className="text-slate-600">Todos nuestros productos cuentan con garantía directa de fábrica.</p>
            </div>
            {/* Card 2 */}
            <div className="group p-8 rounded-2xl bg-white transition-all duration-300 ease-in-out hover:-translate-y-2 hover:scale-105 hover:shadow-2xl border border-transparent hover:border-slate-100 cursor-default">
              <div className="w-16 h-16 bg-amber-50 group-hover:bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-amber-500 group-hover:text-amber-600 transition-colors duration-300 animate-float-delayed-1">
                <Lock className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Seguridad Total</h3>
              <p className="text-slate-600">Equipos de alta tecnología para proteger lo que más te importa.</p>
            </div>
            {/* Card 3 */}
            <div className="group p-8 rounded-2xl bg-white transition-all duration-300 ease-in-out hover:-translate-y-2 hover:scale-105 hover:shadow-2xl border border-transparent hover:border-slate-100 cursor-default">
              <div className="w-16 h-16 bg-slate-50 group-hover:bg-slate-200 rounded-2xl flex items-center justify-center mx-auto mb-6 text-slate-900 group-hover:text-black transition-colors duration-300 animate-float-delayed-2">
                <Video className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Asesoría Técnica</h3>
              <p className="text-slate-600">Te ayudamos a elegir el equipo ideal para tus necesidades.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Location / Contact Section */}
      <section id="ubicacion" className="py-20 bg-gradient-to-r from-blue-950 via-blue-900 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Visita Nuestra Tienda</h2>
              <p className="text-slate-300 text-lg mb-8">
                Encuentra la mejor atención y todos nuestros productos en exhibición. Te esperamos en el centro tecnológico de Lima.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-orange-600/20 p-3 rounded-lg text-orange-500 mt-1">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">Dirección</h4>
                    <p className="text-slate-300 leading-relaxed">
                      Av. Argentina 344, Tiendas K-13 y E-55<br />
                      C.C. El PROGRESO II, Cercado de Lima<br />
                      <span className="text-slate-400 text-sm italic">(Referencia: Polvos Azules - Electrónicos Paruro / Las Malvinas)</span>
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-amber-500/20 p-3 rounded-lg text-amber-500 mt-1">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">Teléfono / WhatsApp</h4>
                    <p className="text-slate-300 text-lg">
                      (51) 930633732
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <a 
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white text-slate-900 hover:bg-slate-100 px-6 py-3 rounded-lg font-bold transition-colors"
                >
                  <MessageCircle className="w-5 h-5 text-[#25D366]" />
                  Escríbenos ahora
                </a>
                <a 
                  href="https://www.google.com/maps/dir/?api=1&destination=Av.+Argentina+344,+Centro+Comercial+El+Progreso+II,+Lima"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white hover:bg-blue-500 px-6 py-3 rounded-lg font-bold transition-colors"
                >
                  <MapPin className="w-5 h-5" />
                  Cómo llegar
                </a>
              </div>
            </div>
            
            <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl border border-slate-700 bg-slate-800">
              <iframe 
                src="https://maps.google.com/maps?q=Av.%20Argentina%20344,%20Lima,%20Centro%20Comercial%20El%20Progreso%20II&t=&z=17&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa de Ubicación de Importaciones Vilca S.A.C."
                className="absolute inset-0"
              ></iframe>
              <div className="absolute bottom-4 left-4 right-4 bg-slate-900/80 backdrop-blur-md border border-slate-700 p-4 rounded-xl pointer-events-none">
                <div className="flex items-center gap-3">
                  <div className="bg-orange-600 p-2 rounded-full">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-white font-medium text-sm">C.C. El PROGRESO II (Las Malvinas)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
