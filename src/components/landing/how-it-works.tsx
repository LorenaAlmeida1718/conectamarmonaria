import { MousePointer2, Zap, Download, FileEdit, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HowItWorks() {
  const steps = [
    {
      icon: <MousePointer2 className="h-5 w-5" />,
      title: "Escolha o plano",
      desc: "Selecione o Plano Básico ou o Premium."
    },
    {
      icon: <Zap className="h-5 w-5" />,
      title: "Acesso imediato",
      desc: "Receba as instruções por e-mail na hora."
    },
    {
      icon: <Download className="h-5 w-5" />,
      title: "Baixe os modelos",
      desc: "Escolha as planilhas que precisa usar."
    },
    {
      icon: <FileEdit className="h-5 w-5" />,
      title: "Edite seus dados",
      desc: "Adapte valores e nomes facilmente."
    },
    {
      icon: <CheckCircle2 className="h-5 w-5" />,
      title: "Organize tudo",
      desc: "Comece a controlar sua rotina hoje."
    }
  ];

  return (
    <section id="como-funciona" className="py-16 bg-background border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-headline font-bold text-white mb-2">
              Como funciona após a compra
            </h2>
            <p className="text-muted-foreground text-sm md:text-base">O passo a passo simples para você começar hoje mesmo.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-4 relative">
            {/* Connecting line for desktop */}
            <div className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-0.5 bg-white/5 -z-0"></div>
            
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center group relative z-10">
                <div className="h-16 w-16 md:h-20 md:w-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary mb-4 transition-all group-hover:bg-primary group-hover:text-white group-hover:shadow-lg group-hover:shadow-primary/20">
                  {step.icon}
                </div>
                <div className="bg-primary text-white h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold mb-2 shadow-sm">
                  {i + 1}
                </div>
                <h3 className="font-bold text-white text-sm mb-1">{step.title}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed max-w-[160px]">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button size="lg" className="h-12 px-8 text-base bg-primary hover:bg-primary/90 font-bold" asChild>
              <a href="#precos">
                QUERO BAIXAR O PACK AGORA <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}