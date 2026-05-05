import { MousePointer2, Zap, Download, FileEdit, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HowItWorks() {
  const steps = [
    {
      icon: <MousePointer2 className="h-6 w-6 text-primary" />,
      title: "Passo 1: Você escolhe o plano",
      desc: "Selecione o Plano Básico ou o Plano Premium, de acordo com o nível de acesso e bônus que deseja receber."
    },
    {
      icon: <Zap className="h-6 w-6 text-primary" />,
      title: "Passo 2: Recebe acesso imediato",
      desc: "Após a confirmação do pagamento, você recebe as instruções para acessar o material."
    },
    {
      icon: <Download className="h-6 w-6 text-primary" />,
      title: "Passo 3: Baixa e escolhe os modelos",
      desc: "Abra as categorias, escolha as planilhas que fazem sentido para você e comece pelos modelos mais úteis."
    },
    {
      icon: <FileEdit className="h-6 w-6 text-primary" />,
      title: "Passo 4: Edita com seus dados",
      desc: "As planilhas são editáveis para você adaptar informações, valores, nomes, datas e categorias."
    },
    {
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />,
      title: "Passo 5: Começa a organizar sua rotina",
      desc: "Use os modelos para controlar finanças, vendas, estoque, clientes, tarefas, estudos ou o que precisar."
    }
  ];

  return (
    <section id="como-funciona" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-secondary mb-4">
              Como funciona após a compra
            </h2>
            <p className="text-lg text-muted-foreground">
              Um processo simples e rápido para você começar a organizar sua vida hoje mesmo.
            </p>
          </div>

          <div className="space-y-8 relative before:absolute before:left-8 md:before:left-1/2 before:top-0 before:bottom-0 before:w-1 before:bg-slate-100 before:-translate-x-1/2 hidden md:block">
            {steps.map((step, i) => (
              <div key={i} className={`flex items-center gap-8 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                <div className="flex-1 text-right">
                  {i % 2 !== 0 && (
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-left">
                      <h3 className="font-bold text-secondary mb-2">{step.title}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  )}
                </div>
                <div className="h-16 w-16 rounded-full bg-primary flex items-center justify-center text-white relative z-10 shadow-lg shadow-primary/20 shrink-0 border-4 border-white">
                  {step.icon}
                </div>
                <div className="flex-1">
                  {i % 2 === 0 && (
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                      <h3 className="font-bold text-secondary mb-2">{step.title}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Mobile version */}
          <div className="md:hidden space-y-6">
            {steps.map((step, i) => (
              <div key={i} className="flex gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center text-white shrink-0">
                  {step.icon}
                </div>
                <div>
                  <h3 className="font-bold text-secondary mb-1">{step.title}</h3>
                  <p className="text-slate-600 text-sm">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Button size="lg" className="h-14 px-8 text-lg bg-primary hover:bg-primary/90 font-bold" asChild>
              <a href="#precos">
                Quero baixar o pack agora <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
