import Link from 'next/link';

export function Footer() {
  return (
    <footer className="py-16 bg-primary text-white/60 border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-12">
          <Link href="/" className="flex flex-col items-center md:items-start">
            <span className="text-2xl font-bold tracking-tighter text-white leading-none">CM CONECTA</span>
            <span className="text-[10px] font-semibold tracking-[0.4em] text-accent uppercase">Marmoraria</span>
          </Link>
          <div className="flex gap-12 text-sm font-medium">
            <Link href="#servicos" className="hover:text-white transition-colors">Serviços</Link>
            <Link href="#portfolio" className="hover:text-white transition-colors">Portfólio</Link>
            <Link href="#contato" className="hover:text-white transition-colors">Contato</Link>
          </div>
          <div className="text-center md:text-right text-sm">
            <p className="text-white font-bold">(99) 9999-9999</p>
            <p>contato@cmconecta.com.br</p>
          </div>
        </div>
        <div className="text-center pt-12 border-t border-white/10 text-[10px] uppercase tracking-widest">
          <p>© 2026 CM Conecta Marmoraria - Mármores, Granitos e Pedras Industriais de Luxo.</p>
        </div>
      </div>
    </footer>
  );
}
