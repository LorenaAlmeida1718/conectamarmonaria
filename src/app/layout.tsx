
import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CM CONECTA MARMORARIAS | Qualidade e Preço Justo',
  description: 'Pias, Escadas e Bancadas em Mármore e Granito. Orçamento gratuito pelo WhatsApp.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
