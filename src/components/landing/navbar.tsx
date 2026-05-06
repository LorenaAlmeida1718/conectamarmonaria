
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-background/60 backdrop-blur-xl border-b border-white/5">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-lg md:text-xl font-bold text-white flex items-center gap-2 group shrink-0">
          <span className="bg-primary text-white p-1 rounded-lg shadow-lg group-hover:scale-110 transition-transform">PP</span>
          <span className="font-headline tracking-tight">PlanilhaPro</span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link href="#solucao" className="text-sm font-medium text-white/70 hover:text-primary transition-colors">Solução</Link>
          <Link href="#categorias" className="text-sm font-medium text-white/70 hover:text-primary transition-colors">Categorias</Link>
          <Link href="#bonus" className="text-sm font-medium text-white/70 hover:text-primary transition-colors">Bônus</Link>
          <Link href="#precos" className="text-sm font-medium text-white/70 hover:text-primary transition-colors">Planos</Link>
        </div>
        <Button variant="default" size="sm" asChild className="bg-primary hover:bg-primary/90 text-white font-bold px-4 md:px-6 rounded-full shadow-lg shadow-primary/20 transition-all hover:scale-105 text-[10px] md:text-xs">
          <Link href="#precos">Acessar Agora</Link>
        </Button>
      </div>
    </nav>
  );
}
