import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex flex-col group">
          <span className="text-lg md:text-xl font-black tracking-tighter text-primary leading-none">CM CONECTA</span>
          <span className="text-[8px] md:text-[10px] font-bold tracking-[0.3em] text-slate-500 uppercase">Marmoraria</span>
        </Link>
        
        <div className="hidden lg:flex items-center gap-8">
          <Link href="#servicos" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Nossos Serviços</Link>
          <Link href="#portfolio" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Trabalhos</Link>
          <Link href="#contato" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Contato</Link>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col items-end mr-2 text-right">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Fale Conosco</span>
            <span className="text-sm font-bold text-primary">(00) 00000-0000</span>
          </div>
          <Button asChild className="whatsapp-green rounded-full px-5 font-bold shadow-md">
            <a href="#" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-4 w-4" /> WHATSAPP
            </a>
          </Button>
        </div>
      </div>
    </nav>
  );
}
