import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MessageCircle, Phone } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white border-b-4 border-primary shadow-lg">
      <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between gap-2">
        <Link href="/" className="flex items-center gap-2 md:gap-3 group shrink-0">
          <div className="relative w-10 h-10 md:w-12 md:h-12 bg-primary rounded-xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300">
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-sm border-2 border-white shadow-sm"></div>
            <span className="text-white font-black text-xl md:text-2xl leading-none select-none">CM</span>
          </div>
          <div className="flex flex-col">
            <span className="text-lg md:text-2xl font-black text-primary leading-none tracking-tighter uppercase italic">Conecta</span>
            <span className="text-[8px] md:text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] mt-0.5">Marmorarias</span>
          </div>
        </Link>
        
        <div className="hidden lg:flex items-center gap-8">
          <Link href="#servicos" className="text-sm font-black text-slate-700 hover:text-primary transition-colors uppercase tracking-widest">Serviços</Link>
          <Link href="#portfolio" className="text-sm font-black text-slate-700 hover:text-primary transition-colors uppercase tracking-widest">Trabalhos</Link>
          <Link href="#orcamento" className="text-sm font-black text-slate-700 hover:text-primary transition-colors uppercase tracking-widest">Orçamento</Link>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <div className="hidden sm:flex items-center gap-2 bg-slate-50 px-3 md:px-4 py-1.5 md:py-2 rounded-full border border-slate-200">
             <Phone className="h-3 w-3 md:h-4 md:w-4 text-primary shrink-0" />
             <span className="text-[10px] md:text-sm font-black text-primary leading-none">(99) 9999-9999</span>
          </div>
          <Button asChild className="whatsapp-green font-black px-4 md:px-6 h-10 md:h-12 rounded-full shadow-lg text-[10px] md:text-sm hover:scale-105 transition-transform">
            <a href="#" target="_blank">
              <MessageCircle className="mr-1 md:mr-2 h-4 w-4 md:h-5 md:w-5 shrink-0" /> <span>Orçamento Gratuito</span>
            </a>
          </Button>
        </div>
      </div>
    </nav>
  );
}
