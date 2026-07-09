import Link from 'next/link';

export function Footer() {
  return (
    <footer className="py-16 bg-chumbo text-white/50 border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <Link href="/" className="flex flex-col items-center md:items-start group">
            <span className="text-3xl font-black tracking-tighter text-white leading-none italic uppercase">CM CONECTA</span>
            <span className="text-[10px] font-bold tracking-[0.4em] text-gold uppercase">Marmoraria</span>
          </Link>
          
          <div className="flex gap-10 text-[10px] font-black uppercase tracking-widest italic">
            <Link href="#servicos" className="hover:text-gold transition-colors">Serviços</Link>
            <Link href="#portfolio" className="hover:text-gold transition-colors">Portfólio</Link>
            <Link href="#contato" className="hover:text-gold transition-colors">Contato</Link>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-widest opacity-40">
          <p>© 2026 CM Conecta Marmoraria - Qualidade de Elite e Preço Justo.</p>
          <p>Número fictício: (99) 9999-9999</p>
        </div>
      </div>
    </footer>
  );
}