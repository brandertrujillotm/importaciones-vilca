'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  MapPin,
  Phone,
  Send,
  MessageCircle,
  ExternalLink,
  Clock,
  Mail,
} from 'lucide-react';
import {
  STORE_LOCATIONS,
  CONTACT_PHONES,
  CONTACT_EMAIL,
  BUSINESS_HOURS,
  getWhatsAppUrl,
} from '@/lib/contact';

export default function ContactoPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Mensaje enviado. Nos pondremos en contacto pronto.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
      <Header />

      <main className="flex-grow py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-extrabold uppercase tracking-widest text-orange-600 mb-2">
              Atención Comercial y Soporte
            </p>
            <h1 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-3 tracking-tight">
              Contáctanos
            </h1>
            <p className="text-base text-slate-600">
              Visítanos en cualquiera de nuestras 2 sedes en Cercado de Lima o comunícate directamente con nuestros asesores por WhatsApp.
            </p>
          </div>

          {/* Tarjetas de las 2 Sedes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {STORE_LOCATIONS.map((store) => (
              <div
                key={store.id}
                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-orange-50 border border-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold text-blue-950">
                      {store.name}
                    </h2>
                    <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                      {store.address}
                    </p>
                    <p className="text-xs text-slate-500 mt-1.5 inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-orange-500" />
                      {BUSINESS_HOURS}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-slate-500">
                    Recojo y demostración de equipos
                  </span>
                  <a
                    href={store.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-blue-950 hover:bg-blue-900 text-white text-xs font-bold px-3.5 py-2 rounded-lg transition-colors shrink-0"
                  >
                    Abrir en Google Maps
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-200">
            {/* Columna izquierda: Formulario */}
            <div className="lg:col-span-7 p-6 sm:p-10">
              <h2 className="text-2xl font-extrabold text-blue-950 mb-2">
                Envíanos un Mensaje
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                Déjanos tu consulta técnica o requerimiento para proyectos y te responderemos a la brevedad.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Nombre completo o Empresa
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500/25 focus:border-blue-950 transition-colors bg-slate-50 focus:bg-white text-slate-900"
                    placeholder="Ej. Juan Pérez / Constructora S.A.C."
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500/25 focus:border-blue-950 transition-colors bg-slate-50 focus:bg-white text-slate-900"
                    placeholder="ejemplo@correo.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500/25 focus:border-blue-950 transition-colors bg-slate-50 focus:bg-white resize-none text-slate-900"
                    placeholder="Indícanos qué equipos o cantidades necesitas..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white py-3.5 px-6 rounded-xl font-bold text-base transition-all shadow-md cursor-pointer"
                >
                  <Send className="w-5 h-5" />
                  Enviar Mensaje
                </button>
              </form>
            </div>

            {/* Columna derecha: Canales directos (2 WhatsApp + Teléfonos + Correo) */}
            <div className="lg:col-span-5 bg-slate-950 p-6 sm:p-10 text-white flex flex-col justify-between relative overflow-hidden">
              <div className="relative z-10 space-y-6">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-widest text-orange-400 mb-1">
                    Atención Inmediata
                  </p>
                  <h2 className="text-2xl font-extrabold text-white">
                    Canales Directos
                  </h2>
                </div>

                {/* Los 2 WhatsApp / Teléfonos */}
                <div className="space-y-3">
                  {CONTACT_PHONES.map((phone) => (
                    <div
                      key={phone.id}
                      className="rounded-xl bg-white/5 border border-white/10 p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="text-xs font-semibold text-slate-400">
                            {phone.label}
                          </p>
                          <a
                            href={phone.telHref}
                            className="text-lg font-extrabold text-white hover:text-orange-400 transition-colors"
                          >
                            {phone.displayWithCode}
                          </a>
                        </div>
                        <a
                          href={phone.telHref}
                          className="p-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-orange-400 transition-colors"
                          aria-label={`Llamar a ${phone.displayWithCode}`}
                        >
                          <Phone className="w-4 h-4" />
                        </a>
                      </div>

                      <a
                        href={getWhatsAppUrl(
                          phone.waNumber,
                          'Hola Importaciones Vilca S.A.C., deseo hacer una consulta comercial.'
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-bold py-2.5 px-4 rounded-lg transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Escribir por WhatsApp
                      </a>
                    </div>
                  ))}
                </div>

                {/* Correo y horario */}
                <div className="pt-4 border-t border-white/10 space-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-orange-400 shrink-0" />
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-slate-200 hover:text-white transition-colors"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-orange-400 shrink-0" />
                    <span className="text-slate-300">{BUSINESS_HOURS}</span>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-8 pt-6 border-t border-white/10 text-xs text-slate-400">
                Envíos diarios a todo Lima Metropolitana y provincias mediante agencias de confianza.
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
