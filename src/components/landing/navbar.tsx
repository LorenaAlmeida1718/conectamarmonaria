import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-chumbo border-b border-gold/30 shadow-2xl">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex flex-col group">
          <span className="text-2xl md:text-3xl font-black tracking-tighter text-white leading-none italic uppercase group-hover:text-gold transition-colors">CM CONECTA</span>
          <span className="text-[10px] md:text-[12px] font-black tracking-[0.4em] text-gold uppercase">Marmoraria</span>
        </Link>
        
        <div className="hidden lg:flex items-center gap-10">
          <Link href="#servicos" className="text-sm font-black text-white hover:text-gold transition-colors uppercase tracking-widest">Serviços</Link>
          <Link href="#portfolio" className="text-sm font-black text-white hover:text-gold transition-colors uppercase tracking-widest">Trabalhos</Link>
          <Link href="#contato" className="text-sm font-black text-white hover:text-gold transition-colors uppercase tracking-widest">Contato</Link>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden sm:flex flex-col items-end mr-2 text-right">
            <span className="text-[10px] font-black text-gold uppercase tracking-widest">Atendimento Direto</span>
            <span className="text-lg font-black text-white italic">(99) 9999-9999</span>
          </div>
          <Button asChild className="whatsapp-green rounded-xl h-12 px-6 font-black shadow-lg shadow-whatsapp-green/20 uppercase italic transition-transform hover:scale-105">
            <a href="#" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-5 w-5" /> ORÇAMENTO
            </a>
          </Button>
        </div>
      </div>
    </nav>
  );
}