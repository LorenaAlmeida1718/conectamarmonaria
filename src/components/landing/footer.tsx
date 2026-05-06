import Link from 'next/link';

export function Footer() {
  return (
    <footer className="py-12 bg-secondary text-white/60 border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
          <Link href="/" className="text-xl font-bold text-white flex items-center gap-2">
            <span className="bg-primary text-white p-1 rounded">PP</span>
            <span>PlanilhaPro</span>
          </Link>
          <div className="flex gap-8 text-sm">
            <a href="https://www.cakto.com.br/compradores" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Termos de Uso</a>
            <a href="https://www.cakto.com.br/politica-de-privacidade" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Políticas de Privacidade</a>
            <Link href="#" className="hover:text-white transition-colors">Contato</Link>
          </div>
        </div>
        <div className="text-center pt-8 border-t border-white/10 text-xs">
          <p>© 2024 PlanilhaPro Pack - Todos os direitos reservados.</p>
          <p className="mt-2">CNPJ: 46.666.453/0001-52 | Suporte: contato.digitallhero@gmail.com</p>
          <p className="mt-4 max-w-2xl mx-auto opacity-40">
            Aviso: Os resultados podem variar de pessoa para pessoa. O uso das planilhas não garante sucesso financeiro automático sem a devida execução e gestão.
          </p>
        </div>
      </div>
    </footer>
  );
}
