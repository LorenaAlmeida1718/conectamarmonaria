import Link from 'next/link';

export function Footer() {
  return (
    <footer className="py-12 bg-slate-900 text-white/40 border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
          <Link href="/" className="flex flex-col items-center md:items-start">
            <span className="text-xl font-bold tracking-tighter text-white leading-none">CM CONECTA</span>
            <span className="text-[10px] font-semibold tracking-[0.2em] text-accent uppercase">Marmoraria</span>
          </Link>
          <div className="flex gap-8 text-sm font-medium">
            <Link href="#produtos" className="hover:text-white transition-colors">Produtos</Link>
            <Link href="#portfolio" className="hover:text-white transition-colors">Portfólio</Link>
            <Link href="#contato" className="hover:text-white transition-colors">Contato</Link>
          </div>
        </div>
        <div className="text-center pt-8 border-t border-white/10 text-xs">
          <p>© 2026 CM Conecta Marmoraria - Todos os direitos reservados.</p>
          <p className="mt-2">Excelência em Mármores, Granitos e Pedras Industriais.</p>
        </div>
      </div>
    </footer>
  );
}