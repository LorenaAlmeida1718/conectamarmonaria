import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-secondary flex items-center gap-2">
          <span className="bg-primary text-white p-1 rounded">PP</span>
          <span>PlanilhaPro</span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link href="#solucao" className="text-sm font-medium hover:text-primary transition-colors">Solução</Link>
          <Link href="#beneficios" className="text-sm font-medium hover:text-primary transition-colors">Benefícios</Link>
          <Link href="#bonus" className="text-sm font-medium hover:text-primary transition-colors">Bônus</Link>
          <Link href="#precos" className="text-sm font-medium hover:text-primary transition-colors">Planos</Link>
        </div>
        <Button variant="default" size="sm" asChild className="bg-primary hover:bg-primary/90">
          <Link href="#precos">Quero Acesso Agora</Link>
        </Button>
      </div>
    </nav>
  );
}