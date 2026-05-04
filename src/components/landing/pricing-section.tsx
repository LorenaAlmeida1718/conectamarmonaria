import { Check, X, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function PricingSection() {
  const plans = [
    {
      name: "Plano Básico",
      price: "R$ 47,00",
      description: "Ideal para quem quer começar a se organizar.",
      features: [
        { text: "Pack com 30 Planilhas Essenciais", included: true },
        { text: "Manual de Uso Básico", included: true },
        { text: "Acesso por 12 meses", included: true },
        { text: "Suporte por E-mail", included: true },
        { text: "App Meu Fluxo Mobile", included: false },
        { text: "Modelos de Contratos", included: false },
        { text: "Templates de PowerPoint", included: false },
        { text: "Atualizações Mensais", included: false },
      ],
      cta: "Escolher Plano Básico",
      highlighted: false
    },
    {
      name: "Plano Premium",
      price: "R$ 97,00",
      description: "A solução definitiva de gestão profissional.",
      features: [
        { text: "Pack com +100 Planilhas Premium", included: true },
        { text: "App Meu Fluxo Mobile (Exclusivo)", included: true },
        { text: "Bônus: 50 Modelos de Contratos", included: true },
        { text: "Bônus: Templates PowerPoint", included: true },
        { text: "Acesso Vitalício", included: true },
        { text: "Suporte VIP WhatsApp", included: true },
        { text: "Atualizações Gratuitas", included: true },
        { text: "Licença de Uso Profissional", included: true },
      ],
      cta: "Quero o Plano Completo",
      highlighted: true
    }
  ];

  return (
    <section id="precos" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-secondary mb-4">
            Escolha o plano ideal para você
          </h2>
          <p className="text-lg text-muted-foreground">
            Acesso imediato após a confirmação do pagamento.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <div 
              key={i} 
              className={`relative rounded-3xl p-8 flex flex-col transition-all duration-300 ${
                plan.highlighted 
                ? 'bg-white border-4 border-primary shadow-2xl scale-105 z-10' 
                : 'bg-white border border-slate-200 shadow-lg mt-8 lg:mt-0'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                  MAIS VANTAJOSO
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-secondary mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-secondary">{plan.price}</span>
                  <span className="text-muted-foreground">/ único</span>
                </div>
                <p className="text-muted-foreground mt-4 text-sm">{plan.description}</p>
              </div>

              <div className="flex-1 space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    {feature.included ? (
                      <Check className="h-5 w-5 text-primary shrink-0" />
                    ) : (
                      <X className="h-5 w-5 text-red-500 shrink-0" />
                    )}
                    <span className={`text-sm ${feature.included ? 'text-slate-700 font-medium' : 'text-slate-400 line-through'}`}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>

              <Button 
                className={`w-full h-14 text-lg font-bold shadow-lg transition-transform hover:scale-105 ${
                  plan.highlighted 
                  ? 'bg-primary hover:bg-primary/90 text-white' 
                  : 'bg-secondary hover:bg-secondary/90 text-white'
                }`}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white p-6 rounded-2xl border border-slate-200 max-w-2xl mx-auto flex items-center gap-4 text-left">
          <div className="bg-orange-100 p-3 rounded-full shrink-0">
            <ShieldCheck className="h-8 w-8 text-orange-600" />
          </div>
          <div>
            <h4 className="font-bold text-secondary">Aproveite a Licença de Revenda (Opcional)</h4>
            <p className="text-sm text-muted-foreground">Adicione a licença simples no checkout e venda o pack como seu, ficando com 100% do lucro.</p>
          </div>
        </div>

        <div className="mt-8 text-center flex items-center justify-center gap-6 flex-wrap opacity-60 grayscale">
          <img src="https://placehold.co/100x40?text=VISA" alt="Visa" />
          <img src="https://placehold.co/100x40?text=MASTERCARD" alt="Mastercard" />
          <img src="https://placehold.co/100x40?text=PIX" alt="PIX" />
          <img src="https://placehold.co/100x40?text=PAGSEGURO" alt="PagSeguro" />
        </div>
      </div>
    </section>
  );
}