import type {Metadata} from 'next';
import './globals.css'; // Global styles
import {QuoteProvider} from '@/context/QuoteContext';
import QuoteDrawer from '@/components/QuoteDrawer';

export const metadata: Metadata = {
  title: 'Importaciones Vilca S.A.C. - Seguridad y Tecnología',
  description:
    'Importadores directos de marcas BELCOM, KOCOM, HAGROY y LINSEG. 2 tiendas en Cercado de Lima: Av. Argentina 344 (C.C. El Progreso II) y Av. Guillermo Dansey 458 (C.C. Nicolini, Psj. 6 Tienda BA 14).',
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
