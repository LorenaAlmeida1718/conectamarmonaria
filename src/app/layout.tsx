import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CM CONECTA MARMORARIA | Qualidade de Elite & Preço Justo',
  description: 'Bancadas, escadas e pias em mármore e granito sob medida. Medição gratuita e instalação rápida.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,700;0,800;1,700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-gold/30">{children}</body>
    </html>
  );
}