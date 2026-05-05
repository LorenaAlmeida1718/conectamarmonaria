import { XCircle, CheckCircle2, AlertCircle, Zap } from 'lucide-react';

export function BeforeAfter() {
  const beforePoints = [
    "Começar planilhas do zero.",
    "Travar em fórmula e layout.",
    "Anotar vendas no WhatsApp.",
    "Controlar gastos no caderno.",
    "Misturar dinheiro pessoal e negócio.",
    "Perder tempo procurando modelos soltos na internet.",
    "Baixar arquivos bagunçados e nunca usar."
  ];

  const afterPoints = [
    "Escolher uma planilha pronta.",
    "Editar com seus próprios dados.",
    "Usar modelos organizados por categoria.",
    "Controlar finanças, vendas, estoque e rotina.",
    "Ter dashboards e bônus com PlanilhaPro Pack",
    "Começar sem precisar dominar Excel.",
    "Pagar uma vez e usar sempre que precisar."
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-secondary mb-4">
            Antes, tudo no improviso. <span className="text-primary">Depois, modelos prontos para usar.</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A transformação que sua gestão precisa para sair da bagunça e ir direto para a organização profissional.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch max-w-6xl mx-auto">
          {/* Antes */}
          <div className="bg-slate-50 rounded-[2.5rem] p-8 md:p-12 border border-slate-100 relative group transition-all">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-12 w-12 rounded-full bg-red-100 flex items-center justify-center">
                <AlertCircle className="h-6 w-6 text-red-500" />
              </div>
              <h3 className="text-2xl font-bold text-secondary">A realidade atual</h3>
            </div>
            
            <ul className="space-y-4">
              {beforePoints.map((point, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-600">
                  <XCircle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
                  <span className="font-medium">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-12 pt-8 border-t border-slate-200">
              <p className="text-sm font-bold text-slate-400 uppercase tracking-widest italic">O RESULTADO: Estresse e falta de clareza</p>
            </div>
          </div>

          {/* Depois */}
          <div className="bg-secondary rounded-[2.5rem] p-8 md:p-12 text-white relative shadow-2xl shadow-primary/20 border-4 border-primary/30">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center">
                <Zap className="h-6 w-6 text-white fill-white" />
              </div>
              <h3 className="text-2xl font-bold">Com PlanilhaPro Pack</h3>
            </div>
            
            <ul className="space-y-4">
              {afterPoints.map((point, i) => (
                <li key={i} className="flex items-start gap-3 text-white/90">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="font-semibold">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-12 pt-8 border-t border-white/10">
              <p className="text-sm font-bold text-primary uppercase tracking-widest italic">O RESULTADO: Gestão rápida e lucrativa</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
