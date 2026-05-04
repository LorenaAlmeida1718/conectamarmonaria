import { XCircle, CheckCircle2, TrendingUp, Clock, ShieldAlert } from 'lucide-react';

export function ProblemSolution() {
  const pains = [
    { icon: <ShieldAlert className="h-6 w-6" />, title: "Bagunça Financeira", desc: "Você não sabe para onde seu dinheiro está indo no final do mês." },
    { icon: <Clock className="h-6 w-6" />, title: "Perda de Tempo", desc: "Passa horas tentando montar fórmulas complexas que nunca funcionam." },
    { icon: <XCircle className="h-6 w-6" />, title: "Decisões no Escuro", desc: "Toma decisões importantes sem dados reais ou visibilidade clara." }
  ];

  const solutions = [
    { icon: <TrendingUp className="h-6 w-6" />, title: "Gestão Profissional", desc: "Dashboards visuais que transformam números em decisões inteligentes." },
    { icon: <CheckCircle2 className="h-6 w-6" />, title: "Pronto para Uso", desc: "Planilhas pré-configuradas: basta preencher os dados e pronto." },
    { icon: <CheckCircle2 className="h-6 w-6" />, title: "Economia Real", desc: "Recupere horas da sua semana automatizando sua rotina administrativa." }
  ];

  return (
    <section id="solucao" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-secondary mb-4">
            Chega de planilhas travadas e desorganização
          </h2>
          <p className="text-lg text-muted-foreground">
            Nós entendemos a dor de tentar gerenciar um negócio ou finanças pessoais sem as ferramentas certas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          <div className="space-y-8 bg-red-50 p-8 rounded-3xl border border-red-100">
            <h3 className="text-2xl font-bold text-red-900 mb-6 flex items-center gap-2">
              <XCircle className="h-8 w-8" /> O cenário atual:
            </h3>
            {pains.map((pain, i) => (
              <div key={i} className="flex gap-4">
                <div className="text-red-600 mt-1">{pain.icon}</div>
                <div>
                  <h4 className="font-bold text-red-900">{pain.title}</h4>
                  <p className="text-red-700/80">{pain.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-8 bg-green-50 p-8 rounded-3xl border border-green-100">
            <h3 className="text-2xl font-bold text-green-900 mb-6 flex items-center gap-2">
              <CheckCircle2 className="h-8 w-8" /> Com o PlanilhaPro:
            </h3>
            {solutions.map((sol, i) => (
              <div key={i} className="flex gap-4">
                <div className="text-primary mt-1">{sol.icon}</div>
                <div>
                  <h4 className="font-bold text-green-900">{sol.title}</h4>
                  <p className="text-green-700/80">{sol.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}