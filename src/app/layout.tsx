import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PlanilhaPro Pack | O Pack de Planilhas Mais Completo do Brasil',
  description: 'Tenha acesso imediato a mais de 100 planilhas e dashboards profissionais prontos para uso. Domine sua gestão hoje mesmo.',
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
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-primary/20 selection:text-primary">{children}</body>
    </html>
  );
}