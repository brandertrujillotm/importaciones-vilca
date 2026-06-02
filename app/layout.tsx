import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'Importaciones Vilca S.A.C. - Seguridad y Tecnología',
  description: 'Importadores directos de marcas BELCOM, KOCOM, COMMAX y EFRMAX. Ubicados en Av. Argentina 344, C.C. El PROGRESO II, Cercado de Lima.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
