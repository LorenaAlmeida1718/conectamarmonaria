import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MessageCircle, Phone } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white border-b-4 border-primary shadow-lg">
      <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between gap-2">
        <Link href="/" className="flex flex-col shrink-0">
          <span className="text-xl md:text-3xl font-black text-primary leading-none">CM CONECTA</span>
          <span className="text-[8px] md:text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">MARMORARIA</span>
        </Link>
        
        <div className="hidden lg:flex items-center gap-6">
          <Link href="#servicos" className="text-sm font-black text-slate-700 hover:text-primary transition-colors">SERVIÇOS</Link>
          <Link href="#portfolio" className="text-sm font-black text-slate-700 hover:text-primary transition-colors">TRABALHOS</Link>
          <Link href="#contato" className="text-sm font-black text-slate-700 hover:text-primary transition-colors">CONTATO</Link>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <div className="hidden sm:flex items-center gap-2 bg-slate-100 px-3 md:px-4 py-1.5 md:py-2 rounded-full border border-slate-200">
             <Phone className="h-3 w-3 md:h-4 md:w-4 text-primary" />
             <span className="text-[10px] md:text-sm font-black text-primary">(99) 9999-9999</span>
          </div>
          <Button asChild className="whatsapp-green font-black px-3 md:px-6 h-10 md:h-12 rounded-full shadow-lg text-[10px] md:text-sm">
            <a href="#" target="_blank">
              <MessageCircle className="mr-1 md:mr-2 h-4 w-4 md:h-5 md:w-5" /> <span className="hidden xs:inline">SOLICITAR ORÇAMENTO GRÁTIS</span><span className="xs:hidden">ORÇAMENTO</span>
            </a>
          </Button>
        </div>
      </div>
    </nav>
  );
}
