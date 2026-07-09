import Link from 'next/link';

export function Footer() {
  return (
    <footer className="py-20 bg-chumbo text-white/50 border-t border-gold/20 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 mb-16">
          <Link href="/" className="flex flex-col group">
            <span className="text-3xl font-black tracking-tighter text-white leading-none italic uppercase group-hover:text-gold transition-colors">CM CONECTA</span>
            <span className="text-xs font-bold tracking-[0.4em] text-gold uppercase">Marmoraria</span>
          </Link>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 sm:gap-20">
            <div className="flex flex-col gap-5">
              <p className="text-white font-black text-sm uppercase tracking-[0.2em] italic">Navegação</p>
              <Link href="#servicos" className="hover:text-gold transition-colors text-base font-bold uppercase italic">Serviços</Link>
              <Link href="#portfolio" className="hover:text-gold transition-colors text-base font-bold uppercase italic">Trabalhos</Link>
              <Link href="#contato" className="hover:text-gold transition-colors text-base font-bold uppercase italic">Contato</Link>
            </div>
            <div className="flex flex-col gap-5">
              <p className="text-white font-black text-sm uppercase tracking-[0.2em] italic">Contato</p>
              <p className="text-lg font-black text-white italic">(99) 9999-9999</p>
              <p className="text-base font-bold text-gold italic uppercase">Atendimento VIP</p>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] md:text-[12px] uppercase tracking-[0.3em] font-black italic">
          <p className="text-center md:text-left">© 2026 CM Conecta Marmoraria - Excelência e Preço Justo.</p>
          <div className="flex gap-10">
            <span className="text-white/20 hover:text-white transition-colors cursor-pointer">Privacidade</span>
            <span className="text-white/20 hover:text-white transition-colors cursor-pointer">Termos</span>
          </div>
        </div>
      </div>
    </footer>
  );
}