import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between">
        <Link href="/" className="flex flex-col">
          <span className="text-xl md:text-2xl font-extrabold text-navy leading-none">CM CONECTA</span>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">MARMORARIA</span>
        </Link>
        
        <div className="hidden lg:flex items-center gap-8">
          <Link href="#servicos" className="text-sm font-bold text-slate-600 hover:text-navy transition-colors">SERVIÇOS</Link>
          <Link href="#portfolio" className="text-sm font-bold text-slate-600 hover:text-navy transition-colors">TRABALHOS</Link>
          <Link href="#contato" className="text-sm font-bold text-slate-600 hover:text-navy transition-colors">CONTATO</Link>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex flex-col items-end mr-2">
             <span className="text-[10px] font-bold text-slate-400 uppercase">Fale Conosco</span>
             <span className="text-base font-bold text-navy">(99) 9999-9999</span>
          </div>
          <Button asChild className="whatsapp-green font-bold px-5 h-10 md:h-12 rounded-lg text-sm md:text-base">
            <a href="#" target="_blank">
              <MessageCircle className="mr-2 h-4 w-4 md:h-5 md:w-5" /> WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </nav>
  );
}
