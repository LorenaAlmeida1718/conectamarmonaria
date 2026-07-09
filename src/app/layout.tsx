import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CM CONECTA MARMORARIA | Mármores, Granitos e Pedras de Luxo',
  description: 'Transforme sua casa com bancadas, escadas e mesas em pedras nobres sob medida. Excelência em acabamento e instalação rápida.',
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
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-accent/20 selection:text-accent">{children}</body>
    </html>
  );
}
