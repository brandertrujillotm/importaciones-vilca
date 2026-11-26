import type {Metadata} from 'next';
import './globals.css'; // Global styles
import {QuoteProvider} from '@/context/QuoteContext';
import QuoteDrawer from '@/components/QuoteDrawer';

export const metadata: Metadata = {
  title: 'Importaciones Vilca S.A.C. - Seguridad y Tecnología',
  description:
    'Importadores directos de marcas BELCOM, KOCOM, HAGROY y LINSEG. 2 tiendas en Cercado de Lima: Av. Argentina 344 (C.C. El Progreso II) y Av. Guillermo Dansey 458 (C.C. Nicolini, Psj. 6 Tienda BA 14).',
  icons: {
    icon: [{ url: '/icon.png', type: 'image/png', sizes: '512x512' }],
    shortcut: '/icon.png',
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'Importaciones Vilca S.A.C. - Seguridad y Tecnología',
    description:
      'Importadores directos de marcas BELCOM, KOCOM, HAGROY y LINSEG. 2 tiendas en Cercado de Lima: Av. Argentina 344 (C.C. El Progreso II) y Av. Guillermo Dansey 458 (C.C. Nicolini, Psj. 6 Tienda BA 14).',
    type: 'website',
    locale: 'es_PE',
    siteName: 'Importaciones Vilca S.A.C.',
    images: [
      {
        url: '/logo-icon.png',
        width: 1654,
        height: 632,
        alt: 'Importaciones Vilca S.A.C. - Seguridad y Tecnología',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Importaciones Vilca S.A.C. - Seguridad y Tecnología',
    description:
      'Importadores directos de seguridad electrónica: videoporteros, intercomunicadores, cercos eléctricos y alarmas.',
    images: ['/logo-icon.png'],
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="es">
      <body suppressHydrationWarning>
        <QuoteProvider>
          {children}
          <QuoteDrawer />
        </QuoteProvider>
      </body>
    </html>
  );
}
