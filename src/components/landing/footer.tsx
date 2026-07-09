import Link from 'next/link';

export function Footer() {
  return (
    <footer className="py-16 bg-navy text-white/70">
      <div className="container mx-auto px-4 text-center">
        <div className="flex flex-col items-center gap-8 mb-12">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 md:w-14 md:h-14 bg-white rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform duration-300">
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-accent rounded-sm border-2 border-navy shadow-sm"></div>
              <span className="text-primary font-black text-2xl md:text-3xl leading-none uppercase italic">CM</span>
            </div>
            <div className="flex flex-col items-start">
              <span className="text-2xl md:text-3xl font-black text-white leading-none tracking-tighter uppercase italic">Conecta</span>
              <span className="text-[10px] md:text-xs font-bold text-accent uppercase tracking-[0.4em] mt-1">Marmoraria</span>
            </div>
          </Link>
          
          <div className="flex flex-wrap justify-center gap-8 text-xs font-black uppercase tracking-widest">
            <Link href="#servicos" className="hover:text-white transition-colors border-b-2 border-transparent hover:border-accent pb-1">Serviços</Link>
            <Link href="#portfolio" className="hover:text-white transition-colors border-b-2 border-transparent hover:border-accent pb-1">Portfólio</Link>
            <Link href="#orcamento" className="hover:text-white transition-colors border-b-2 border-transparent hover:border-accent pb-1">Contato</Link>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/10 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] space-y-4">
          <p>© 2026 CM CONECTA MARMORARIA - QUALIDADE E PREÇO JUSTO.</p>
          <p className="text-white/20 max-w-lg mx-auto leading-relaxed">As imagens deste site são ilustrativas para demonstração de portfólio. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
