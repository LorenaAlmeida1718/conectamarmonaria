import { MousePointer2, Zap, Download, FileEdit, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HowItWorks() {
  const steps = [
    {
      icon: <MousePointer2 className="h-6 w-6" />,
      title: "Escolha o plano",
      desc: "Selecione o Plano Básico ou o Premium."
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Acesso imediato",
      desc: "Receba as instruções por e-mail na hora."
    },
    {
      icon: <Download className="h-6 w-6" />,
      title: "Baixe os modelos",
      desc: "Escolha as planilhas que precisa usar."
    },
    {
      icon: <FileEdit className="h-6 w-6" />,
      title: "Edite seus dados",
      desc: "Adapte valores e nomes facilmente."
    },
    {
      icon: <CheckCircle2 className="h-6 w-6" />,
      title: "Organize tudo",
      desc: "Comece a controlar sua rotina hoje."
    },
    {
      icon: <Sparkles className="h-6 w-6" />,
      title: "Aproveite bônus",
      desc: "Acesse os materiais extras exclusivos."
    }
  ];

  return (
    <section id="como-funciona" className="py-24 bg-background border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-white mb-4">
              Como funciona após a compra
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">O passo a passo simples para você começar hoje mesmo sem nenhuma dificuldade.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 md:gap-4 relative">
            {/* Connecting line for desktop */}
            <div className="hidden lg:block absolute top-12 left-[8%] right-[8%] h-0.5 bg-white/5 -z-0"></div>
            
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center group relative z-10">
                <div className="h-20 w-20 md:h-24 md:w-24 rounded-[2.5rem] bg-white/5 border border-white/10 flex items-center justify-center text-primary mb-6 transition-all group-hover:bg-primary group-hover:text-white group-hover:shadow-xl group-hover:shadow-primary/20 group-hover:-translate-y-1">
                  {step.icon}
                </div>
                <div className="bg-primary text-white h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold mb-3 shadow-lg shadow-primary/20 border border-white/10">
                  {i + 1}
                </div>
                <h3 className="font-bold text-white text-base mb-2 group-hover:text-primary transition-colors">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-[180px]">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-20 text-center">
            <Button size="lg" className="h-14 px-12 text-lg bg-primary hover:bg-primary/90 font-bold shadow-2xl shadow-primary/30 transition-all hover:scale-105" asChild>
              <a href="#precos">
                QUERO BAIXAR O PACK AGORA <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
