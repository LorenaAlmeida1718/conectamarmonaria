import Link from 'next/link';

export function Footer() {
  return (
    <footer className="py-12 bg-slate-900 text-white/60">
      <div className="container mx-auto px-4 text-center">
        <div className="flex flex-col items-center gap-6 mb-10">
          <Link href="/" className="flex flex-col items-center">
            <span className="text-xl font-extrabold text-white">CM CONECTA</span>
            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.3em]">MARMORARIA</span>
          </Link>
          
          <div className="flex gap-8 text-xs font-bold uppercase tracking-widest">
            <Link href="#servicos" className="hover:text-white transition-colors">Serviços</Link>
            <Link href="#portfolio" className="hover:text-white transition-colors">Trabalhos</Link>
            <Link href="#contato" className="hover:text-white transition-colors">Contato</Link>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 text-[10px] font-bold uppercase tracking-widest">
          <p>© 2026 CM CONECTA MARMORARIA - QUALIDADE E PREÇO JUSTO.</p>
          <p className="mt-2 text-white/20">Imagens meramente ilustrativas para demonstração.</p>
        </div>
      </div>
    </footer>
  );
}
