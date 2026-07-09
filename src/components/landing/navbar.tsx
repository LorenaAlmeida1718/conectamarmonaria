import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MessageCircle, Phone } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-luxury-dark/95 backdrop-blur-sm border-b border-white/10">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex flex-col group">
          <span className="text-xl md:text-2xl font-display font-bold text-white tracking-wider">CM CONECTA</span>
          <span className="text-[10px] font-medium tracking-[0.5em] text-gold uppercase -mt-1">MARMORARIA</span>
        </Link>
        
        <div className="hidden lg:flex items-center gap-10">
          <Link href="#servicos" className="text-xs font-semibold text-white/70 hover:text-gold uppercase tracking-widest transition-colors">Serviços</Link>
          <Link href="#sobre" className="text-xs font-semibold text-white/70 hover:text-gold uppercase tracking-widest transition-colors">Sobre</Link>
          <Link href="#contato" className="text-xs font-semibold text-white/70 hover:text-gold uppercase tracking-widest transition-colors">Contato</Link>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col items-end mr-4">
             <span className="text-[10px] font-bold text-gold uppercase tracking-widest">Ligue Agora</span>
             <span className="text-lg font-bold text-white italic">(99) 9999-9999</span>
          </div>
          <Button asChild className="whatsapp-green font-bold px-6 h-12 rounded-full transition-transform hover:scale-105">
            <a href="#" target="_blank">
              <MessageCircle className="mr-2 h-5 w-5" /> WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </nav>
  );
}