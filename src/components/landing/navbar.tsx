import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Phone, MessageCircle } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex flex-col group">
          <span className="text-xl md:text-2xl font-black tracking-tighter text-primary leading-none transition-colors group-hover:text-accent">CM CONECTA</span>
          <span className="text-[10px] md:text-xs font-bold tracking-[0.3em] text-accent uppercase">Marmoraria</span>
        </Link>
        
        <div className="hidden lg:flex items-center gap-10">
          <Link href="#servicos" className="text-sm font-semibold text-slate-600 hover:text-accent transition-colors">Serviços</Link>
          <Link href="#portfolio" className="text-sm font-semibold text-slate-600 hover:text-accent transition-colors">Projetos</Link>
          <Link href="#contato" className="text-sm font-semibold text-slate-600 hover:text-accent transition-colors">Orçamento</Link>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col items-end mr-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Atendimento Imediato</span>
            <span className="text-sm font-bold text-primary">(00) 00000-0000</span>
          </div>
          <Button asChild className="bg-primary hover:bg-primary/90 text-white rounded-full px-6 font-bold shadow-lg">
            <a href="#" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-4 w-4" /> WHATSAPP
            </a>
          </Button>
        </div>
      </div>
    </nav>
  );
}