import type { Metadata } from 'next';
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  ExternalLink,
  Mail,
  Navigation,
  Store,
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  STORE_LOCATIONS,
  CONTACT_PHONES,
  CONTACT_EMAIL,
  BUSINESS_HOURS,
  getWhatsAppUrl,
} from '@/lib/contact';

export const metadata: Metadata = {
  title: 'Ubicación | Importaciones Vilca',
  description:
    'Visítanos en nuestras 2 sedes en Cercado de Lima: Av. Argentina 344 (C.C. El Progreso II) y Av. Guillermo Dansey 458 (C.C. Nicolini, Psj. 6 Tienda BA 14).',
};

export default function UbicacionPage() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
      <Header />

      <main className="flex-grow py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Encabezado */}
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-extrabold uppercase tracking-wider mb-3">
              <Store className="w-3.5 h-3.5" />
              <span>2 Tiendas en Cercado de Lima</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight mb-3">
              Ubicación de Nuestras Tiendas
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Visítanos para recojo inmediato, demostración de equipos y asesoría técnica personalizada para proyectos e instaladores.
            </p>
          </div>

          {/* Tarjetas de las 2 Sedes con sus mapas embebidos */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {STORE_LOCATIONS.map((store, index) => (
              <article
                key={store.id}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs flex flex-col"
              >
                {/* Cabecera de Sede */}
                <div className="p-6 border-b border-slate-100 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-extrabold uppercase tracking-wider bg-blue-950 text-white">
                      <MapPin className="w-3.5 h-3.5 text-orange-400" />
                      Sede {index + 1}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                      <Clock className="w-3.5 h-3.5 text-orange-600" />
                      {BUSINESS_HOURS}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-xl font-extrabold text-blue-950">
                      {store.name}
                    </h2>
                    <p className="text-sm sm:text-base text-slate-700 mt-1 leading-relaxed">
                      {store.address}
                    </p>
                  </div>
                </div>

                {/* Mapa embebido */}
                <div className="relative h-72 sm:h-80 w-full bg-slate-100">
                  <iframe
                    src={store.mapsEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`Mapa de ${store.name}`}
                    className="absolute inset-0"
                  />
                </div>

                {/* Pie de tarjeta con CTA a Google Maps */}
                <div className="p-5 bg-slate-50 border-t border-slate-200 mt-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs text-slate-600">
                    <span className="font-bold text-slate-900 block">
                      {store.shortName}
                    </span>
                    <span>Recojo en tienda y atención mayorista</span>
                  </div>
                  <a
                    href={store.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-colors shadow-xs shrink-0"
                  >
                    <Navigation className="w-4 h-4" />
                    Cómo llegar en Google Maps
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Bloque de Horario y Atención Directa por WhatsApp */}
          <section className="bg-slate-950 text-white rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-3">
                <p className="text-xs font-extrabold uppercase tracking-widest text-orange-400">
                  Atención y Horarios
                </p>
                <h2 className="text-2xl font-extrabold tracking-tight">
                  ¿Vienes a recoger tu pedido?
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Confirma disponibilidad de stock antes de acercarte a cualquiera de nuestras sedes escribiendo a nuestros asesores.
                </p>
                <div className="pt-2 space-y-2 text-sm text-slate-200">
                  <p className="inline-flex items-center gap-2">
                    <Clock className="w-4 h-4 text-orange-400 shrink-0" />
                    <span>
                      <strong>Horario:</strong> {BUSINESS_HOURS}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-orange-400 shrink-0" />
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="hover:text-orange-400 transition-colors"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CONTACT_PHONES.map((phone) => (
                  <div
                    key={phone.id}
                    className="rounded-xl bg-white/5 border border-white/10 p-5 flex flex-col justify-between gap-4"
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
                        'Hola Importaciones Vilca S.A.C., deseo consultar stock para recojo en tienda.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-bold py-2.5 px-4 rounded-xl transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      WhatsApp {phone.display}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
