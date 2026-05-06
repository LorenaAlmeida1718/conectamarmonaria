import { XCircle, CheckCircle2, Clock, Ban, Zap, Layout } from 'lucide-react';

export function ProblemSolution() {
  return (
    <section id="solucao" className="py-24 bg-background overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-headline font-bold text-white mb-6 leading-tight">
            O problema não é falta de planilha. <br className="hidden md:block" />
            <span className="text-primary">É falta de uma solução pronta.</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Você até pode abrir o Excel e tentar montar tudo sozinho. Mas aí vem a realidade:
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* A Realidade Chata */}
          <div className="space-y-6 bg-white/5 p-8 md:p-12 rounded-[2rem] border border-white/10 relative group transition-all">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 text-red-400 font-bold text-sm mb-4 border border-red-500/20">
              <Ban className="h-4 w-4" /> A REALIDADE CHATA
            </div>
            <p className="text-lg text-white/80 leading-relaxed">
              Você precisa criar campos, pensar nas fórmulas, organizar categorias, testar cálculos, deixar tudo bonito e ainda torcer para não quebrar tudo quando editar uma célula.
            </p>
            <div className="grid gap-4 mt-8">
              {[
                "Horas perdidas em fórmulas complexas",
                "Design amador e confuso",
                "Cálculos que dão erro do nada",
                "Frustração de começar do zero"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-white/50">
                  <XCircle className="h-5 w-5 text-red-500/60 shrink-0" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* A Solução Pro */}
          <div className="space-y-6 bg-secondary p-8 md:p-12 rounded-[2rem] text-white relative group transition-all border border-primary/30 shadow-2xl shadow-primary/10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 text-accent font-bold text-sm mb-4 border border-primary/20">
              <Zap className="h-4 w-4 fill-accent" /> COM O PLANILHAPRO PACK
            </div>
            <h3 className="text-2xl font-bold">Você pula essa parte chata.</h3>
            <p className="text-lg text-white/80 leading-relaxed">
              Você recebe modelos prontos para diversas áreas e pode usar como base para organizar finanças pessoais, controle de vendas, fluxo de caixa, estoque, clientes, estudos, tarefas, rotina e muito mais.
            </p>
            <div className="grid gap-4 mt-8">
              {[
                "Dashboards visuais e profissionais",
                "Fórmulas 100% testadas e seguras",
                "Interface intuitiva e fácil de usar",
                "Uso imediato após o download"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-white/90">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                  <span className="font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20 text-center">
          <div className="inline-block p-1 rounded-2xl bg-gradient-to-r from-primary via-accent to-primary">
            <div className="bg-background px-8 py-6 rounded-xl">
              <p className="text-2xl md:text-3xl font-bold text-white flex flex-col md:flex-row items-center gap-3">
                <Layout className="h-8 w-8 text-primary" />
                <span>Em vez de começar do zero, <span className="text-primary underline decoration-accent decoration-4 underline-offset-4">comece de um modelo pronto.</span></span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}