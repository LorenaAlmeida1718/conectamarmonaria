import Link from 'next/link';

export function Footer() {
  return (
    <footer className="py-20 bg-primary text-white/40 border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 mb-16">
          <Link href="/" className="flex flex-col">
            <span className="text-3xl font-black tracking-tighter text-white leading-none">CM CONECTA</span>
            <span className="text-xs font-bold tracking-[0.4em] text-accent uppercase">Marmoraria</span>
          </Link>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 sm:gap-20">
            <div className="flex flex-col gap-4">
              <p className="text-white font-bold text-sm uppercase tracking-widest">Navegação</p>
              <Link href="#servicos" className="hover:text-accent transition-colors text-sm">Serviços</Link>
              <Link href="#portfolio" className="hover:text-accent transition-colors text-sm">Projetos</Link>
              <Link href="#contato" className="hover:text-accent transition-colors text-sm">Contato</Link>
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-white font-bold text-sm uppercase tracking-widest">Contato</p>
              <p className="text-sm">(00) 00000-0000</p>
              <p className="text-sm">comercial@cmconecta.com.br</p>
            </div>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.2em] font-bold">
          <p>© 2026 CM Conecta Marmoraria - Excelência em Pedras Ornamentais.</p>
          <div className="flex gap-8">
            <span className="text-white/20">Política de Privacidade</span>
            <span className="text-white/20">Termos de Uso</span>
          </div>
        </div>
      </div>
    </footer>
  );
}