'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { MapPin, Phone, Send, Facebook, Instagram } from 'lucide-react';

export default function ContactoPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const whatsappNumber = '51930633732';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // En una aplicación real, esto enviaría los datos a una API
    alert('Mensaje enviado. Nos pondremos en contacto pronto.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-blue-50 font-sans text-blue-950 flex flex-col">
      <Header />
      
      <main className="flex-grow py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl md:text-5xl font-extrabold text-blue-950 mb-4 tracking-tight">Contáctanos</h1>
            <div className="w-24 h-1.5 bg-orange-600 mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-blue-900">
              Estamos aquí para ayudarte. Envíanos tus consultas o visítanos en nuestra tienda.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 bg-white/80 backdrop-blur-md rounded-3xl shadow-xl overflow-hidden border border-blue-950/10">
            
            {/* Left Column: Form */}
            <div className="p-8 md:p-12 lg:p-16">
              <h2 className="text-2xl font-bold text-blue-950 mb-6">Envíanos un Mensaje</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-blue-900 mb-2">Nombre completo</label>
                  <input 
                    type="text" 
                    id="name" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-blue-950/20 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors bg-white/50 focus:bg-white text-blue-950"
                    placeholder="Ej. Juan Pérez"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-blue-900 mb-2">Correo electrónico</label>
                  <input 
                    type="email" 
                    id="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-blue-950/20 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors bg-white/50 focus:bg-white text-blue-950"
                    placeholder="ejemplo@correo.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-blue-900 mb-2">Mensaje</label>
                  <textarea 
                    id="message" 
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-blue-950/20 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors bg-white/50 focus:bg-white resize-none text-blue-950"
                    placeholder="¿En qué podemos ayudarte?"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white py-4 px-6 rounded-xl font-bold text-lg transition-all shadow-lg shadow-orange-600/30 hover:shadow-orange-600/40 hover:-translate-y-0.5"
                >
                  <Send className="w-5 h-5" />
                  Enviar Mensaje
                </button>
              </form>
            </div>

            {/* Right Column: Info */}
            <div className="bg-blue-950 p-8 md:p-12 lg:p-16 text-white flex flex-col justify-between relative overflow-hidden">
              {/* Decorative background elements */}
              <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-orange-600 rounded-full opacity-20 blur-3xl"></div>
              <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-64 h-64 bg-sky-500 rounded-full opacity-10 blur-3xl"></div>

              <div className="relative z-10">
                <h2 className="text-2xl font-bold text-white mb-8">Información Directa</h2>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="bg-white/10 p-3 rounded-xl text-orange-400 shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white mb-1">Dirección</h4>
                      <p className="text-blue-100 leading-relaxed">
                        Av. Argentina 344, Tiendas K-13 y E-55<br />
                        C.C. El PROGRESO II, Cercado de Lima<br />
                        <span className="text-blue-300 text-sm italic">(Referencia: Polvos Azules - Electrónicos Paruro / Las Malvinas)</span>
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="bg-white/10 p-3 rounded-xl text-sky-400 shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white mb-1">Teléfono / WhatsApp</h4>
                      <a 
                        href={`https://wa.me/51930623332`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-100 hover:text-white text-lg transition-colors inline-block"
                      >
                        +51 930623332
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-12 pt-8 border-t border-white/10">
                <h4 className="text-lg font-bold text-white mb-6">Síguenos</h4>
                <div className="flex gap-4">
                  <a href="#" className="w-12 h-12 rounded-full bg-white/10 hover:bg-orange-600 flex items-center justify-center text-white transition-all hover:scale-110 hover:shadow-lg hover:shadow-orange-600/30" aria-label="Facebook">
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-12 h-12 rounded-full bg-white/10 hover:bg-orange-600 flex items-center justify-center text-white transition-all hover:scale-110 hover:shadow-lg hover:shadow-orange-600/30" aria-label="Instagram">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-12 h-12 rounded-full bg-white/10 hover:bg-orange-600 flex items-center justify-center text-white transition-all hover:scale-110 hover:shadow-lg hover:shadow-orange-600/30" aria-label="TikTok">
                    {/* Custom TikTok SVG */}
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
