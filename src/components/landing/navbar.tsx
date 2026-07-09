import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Phone } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex flex-col">
          <span className="text-xl md:text-2xl font-bold tracking-tighter text-primary leading-none">CM CONECTA</span>
          <span className="text-[10px] md:text-xs font-semibold tracking-[0.2em] text-accent uppercase">Marmoraria</span>
        </Link>
        
        <div className="hidden lg:flex items-center gap-8">
          <Link href="#servicos" className="text-sm font-medium hover:text-accent transition-colors">Serviços</Link>
          <Link href="#portfolio" className="text-sm font-medium hover:text-accent transition-colors">Projetos</Link>
          <Link href="#contato" className="text-sm font-medium hover:text-accent transition-colors">Orçamento</Link>
        </div>

        <Button asChild className="bg-green-600 hover:bg-green-700 text-white rounded-full px-6 font-bold shadow-lg shadow-green-200">
          <a href="https://wa.me/5599999999999" target="_blank" rel="noopener noreferrer">
            <Phone className="mr-2 h-4 w-4" /> (99) 9999-9999
          </a>
        </Button>
      </div>
    </nav>
  );
}
