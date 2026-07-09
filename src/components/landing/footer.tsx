import Link from 'next/link';

export function Footer() {
  return (
    <footer className="py-20 bg-luxury-dark text-white/40 border-t border-white/5">
      <div className="container mx-auto px-4 text-center">
        <div className="flex flex-col items-center gap-8 mb-12">
          <Link href="/" className="flex flex-col items-center group">
            <span className="text-2xl font-display font-bold text-white tracking-wider">CM CONECTA</span>
            <span className="text-[10px] font-medium tracking-[0.5em] text-gold uppercase -mt-1">MARMORARIA</span>
          </Link>
          
          <div className="flex gap-12 text-[10px] font-bold uppercase tracking-[0.3em]">
            <Link href="#servicos" className="hover:text-gold transition-colors">Serviços</Link>
            <Link href="#sobre" className="hover:text-gold transition-colors">Sobre</Link>
            <Link href="#contato" className="hover:text-gold transition-colors">Contato</Link>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 text-[10px] font-medium uppercase tracking-[0.2em]">
          <p>© 2026 CM CONECTA MARMORARIA - QUALIDADE DE ELITE E PREÇO JUSTO.</p>
          <p className="mt-2 text-white/20">Todos os direitos reservados. Fotos meramente ilustrativas.</p>
        </div>
      </div>
    </footer>
  );
}