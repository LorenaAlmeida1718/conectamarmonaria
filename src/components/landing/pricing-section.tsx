
import { Check, X, ShieldCheck, Zap, Smartphone, Layout, FileText, Presentation, HelpCircle, ArrowRight, Lock, Trophy, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export function PricingSection() {
  const plans = [
    {
      name: "Plano Básico",
      price: "R$ 10",
      oldPrice: "R$ 27,00",
      description: "Para quem quer começar com o essencial",
      features: [
        { text: "Pack básico de planilhas prontas", included: true },
        { text: "Planilhas editáveis", included: true },
        { text: "Modelos organizados para uso simples", included: true },
        { text: "Acesso imediato após a compra", included: true },
        { text: "Garantia de 7 dias", included: true },
      ],
      notIncluded: [
        { text: "App Meu Fluxo" },
        { text: "Modelos de contratos em Word" },
        { text: "Arquivos editáveis para PowerPoint" },
        { text: "Planilhas com dashboards exclusivas" },
        { text: "Garantia estendida de 14 dias" },
      ],
      target: [
        "Começar com um pacote simples",
        "Ter planilhas prontas para editar",
        "Organizar tarefas e controles sem criar do zero",
        "Pagar pouco e testar com segurança"
      ],
      cta: "QUERO O PLANO BÁSICO!",
      link: "https://pay.cakto.com.br/tosomga_874202",
      highlighted: false
    },
    {
      name: "Plano Premium",
      price: "R$ 27",
      oldPrice: "R$ 67,00",
      description: "Mais completo",
      features: [
        { text: "Pack completo com +18 mil planilhas", included: true },
        { text: "Planilhas 100% editáveis", included: true },
        { text: "Modelos organizados em pastas", included: true },
        { text: "Finanças, vendas, estoque, clientes e mais", included: true },
        { text: "Planilhas com dashboards exclusivas", included: true },
        { text: "App Meu Fluxo (Entradas, gastos, retiradas)", included: true },
        { text: "+2mil modelos de Contratos Word", included: true },
        { text: "+2mil arquivos editáveis para PowerPoint", included: true },
        { text: "Passo a passo para usar as planilhas", included: true },
        { text: "Suporte incluso", included: true },
        { text: "Acesso imediato", included: true },
        { text: "Garantia de 14 dias", included: true },
      ],
      target: [
        "Ter o pacote mais completo",
        "Organizar várias áreas da vida ou negócio",
        "Usar modelos com aparência profissional",
        "Controlar melhor dinheiro, vendas e estoque",
        "Receber ferramentas extras além das planilhas",
        "Mais recursos e mais segurança"
      ],
      cta: "QUERO O PLANO PREMIUM!",
      link: "https://pay.cakto.com.br/py2vga9_874197",
      highlighted: true
    }
  ];

  return (
    <section id="precos" className="py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-headline font-bold text-secondary mb-6">
            Escolha como quer acessar o Pack de Planilhas
          </h2>
          <p className="text-lg text-muted-foreground">
            Você pode começar pelo plano básico, com acesso ao pacote essencial de planilhas, ou escolher o plano premium, que libera o pack completo com ferramentas extras para deixar sua organização mais prática.
          </p>
          <div className="mt-6 inline-flex flex-wrap justify-center gap-4 text-sm font-semibold text-secondary">
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-primary" /> Pagamento Único</span>
            <span className="flex items-center gap-1.5"><Zap className="h-4 w-4 text-primary" /> Acesso Imediato</span>
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-primary" /> Garantia Incondicional</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-24">
          {plans.map((plan, i) => (
            <div 
              key={i} 
              className={`relative rounded-[2.5rem] p-8 md:p-10 flex flex-col transition-all duration-300 bg-white ${
                plan.highlighted 
                ? 'border-4 border-primary shadow-2xl scale-105 z-10' 
                : 'border border-slate-200 shadow-lg mt-8 lg:mt-0'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-6 py-2 rounded-full uppercase tracking-widest shadow-lg">
                  MAIS VENDIDO
                </div>
              )}
              
              <div className="mb-8 text-center">
                <h3 className={`text-2xl font-bold mb-4 ${plan.highlighted ? 'text-primary' : 'text-secondary'}`}>{plan.name}</h3>
                <div className="flex flex-col items-center">
                  <p className="text-red-600 font-bold line-through text-lg uppercase tracking-tight">DE {plan.oldPrice}</p>
                  <p className="text-slate-500 font-bold text-sm tracking-wider">POR APENAS</p>
                  <p className="text-primary text-6xl md:text-7xl font-black mt-1 leading-none">{plan.price}</p>
                  <p className="text-slate-600 font-bold text-lg mt-2">(Pagamento único)</p>
                </div>
              </div>

              <div className="flex-1 space-y-8">
                <div className="pt-6 border-t border-slate-100">
                  <h4 className="text-sm font-bold text-secondary uppercase tracking-wider mb-4">O QUE VOCÊ RECEBE:</h4>
                  <ul className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-700 font-medium">{feature.text}</span>
                      </li>
                    ))}
                    {plan.notIncluded?.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 opacity-40">
                        <X className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-500 line-through">{feature.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-slate-100">
                  <h4 className="text-sm font-bold text-secondary uppercase tracking-wider mb-4">INDICADO PARA QUEM QUER:</h4>
                  <ul className="space-y-3">
                    {plan.target.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-slate-300 mt-2 shrink-0"></div>
                        <span className="text-sm text-slate-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10">
                <Button 
                  className={`w-full h-16 text-xl font-bold rounded-2xl transition-all hover:scale-[1.02] shadow-xl ${
                    plan.highlighted 
                    ? 'bg-primary hover:bg-primary/90 text-white shadow-primary/20 animate-pulse-gentle' 
                    : 'bg-secondary hover:bg-secondary/90 text-white'
                  }`}
                  asChild
                >
                  <a href={plan.link} target={plan.link.startsWith('http') ? "_blank" : "_self"} rel={plan.link.startsWith('http') ? "noopener noreferrer" : ""}>{plan.cta}</a>
                </Button>
                
                <div className="mt-4 flex flex-col items-center gap-4">
                  <p className="flex items-center gap-1.5 text-xs text-slate-500 font-bold">
                    <Lock className="h-3 w-3" /> Acesso imediato no e-mail
                  </p>
                  
                  <div className="flex items-center justify-center gap-6 w-full opacity-60">
                    <div className="flex flex-col items-center gap-1">
                      <Trophy className="h-4 w-4 text-slate-800" />
                      <span className="text-[9px] font-black uppercase text-center leading-tight">Satisfação<br/>Garantida</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <ShieldCheck className="h-4 w-4 text-slate-800" />
                      <span className="text-[9px] font-black uppercase text-center leading-tight">Compra<br/>Segura</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <Shield className="h-4 w-4 text-slate-800" />
                      <span className="text-[9px] font-black uppercase text-center leading-tight">Privacidade<br/>Protegida</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Section */}
        <div className="max-w-4xl mx-auto mb-24">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-secondary">Compare os planos</h3>
          </div>
          <div className="bg-white rounded-[2rem] border border-slate-200 shadow-xl overflow-hidden">
            <div className="grid grid-cols-2">
              <div className="p-8 border-r border-slate-100 bg-slate-50/50">
                <h4 className="text-xl font-bold text-secondary mb-4">Plano Básico — R$10</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                    <Check className="h-4 w-4 text-primary" /> Inclui o pack básico
                  </li>
                  <li className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                    <Check className="h-4 w-4 text-primary" /> Planilhas editáveis
                  </li>
                  <li className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                    <Check className="h-4 w-4 text-primary" /> Acesso imediato
                  </li>
                  <li className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                    <Check className="h-4 w-4 text-primary" /> Garantia de 7 dias
                  </li>
                </ul>
              </div>
              <div className="p-8 bg-primary/5">
                <h4 className="text-xl font-bold text-primary mb-4">Plano Premium — R$27</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2 text-sm text-slate-700 font-bold">
                    <Check className="h-4 w-4 text-primary" /> Pack completo (+18 mil)
                  </li>
                  <li className="flex items-center gap-2 text-sm text-slate-700 font-bold">
                    <Check className="h-4 w-4 text-primary" /> Planilhas com dashboards
                  </li>
                  <li className="flex items-center gap-2 text-sm text-slate-700 font-bold">
                    <Check className="h-4 w-4 text-primary" /> App Meu Fluxo
                  </li>
                  <li className="flex items-center gap-2 text-sm text-slate-700 font-bold">
                    <Check className="h-4 w-4 text-primary" /> +2mil modelos de Contratos Word
                  </li>
                  <li className="flex items-center gap-2 text-sm text-slate-700 font-bold">
                    <Check className="h-4 w-4 text-primary" /> +2mil arquivos editáveis para PowerPoint
                  </li>
                  <li className="flex items-center gap-2 text-sm text-slate-700 font-bold">
                    <Check className="h-4 w-4 text-primary" /> Passo a passo e Suporte
                  </li>
                  <li className="flex items-center gap-2 text-sm text-slate-700 font-bold">
                    <Check className="h-4 w-4 text-primary" /> Garantia de 14 dias
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Why Premium Section */}
        <div className="max-w-4xl mx-auto mb-24 text-center">
          <div className="bg-secondary text-white p-10 md:p-16 rounded-[3rem] shadow-2xl relative overflow-hidden">
             <div className="relative z-10 space-y-6">
                <h3 className="text-2xl md:text-3xl font-bold">O Plano Premium vale muito mais por apenas R$17 a mais</h3>
                <p className="text-white/80 text-lg leading-relaxed max-w-2xl mx-auto">
                  Por R$17 a mais, você sai de um pacote básico para uma versão muito mais completa, com planilhas extras, dashboards, arquivos editáveis, contratos, suporte, passo a passo e o app Meu Fluxo.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
                  <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                    <p className="font-bold">Sem mensalidade</p>
                  </div>
                  <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                    <p className="font-bold">Sem instalação</p>
                  </div>
                  <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                    <p className="font-bold">Sem criar do zero</p>
                  </div>
                </div>
             </div>
             <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px]"></div>
          </div>
        </div>

        {/* Detailed Premium Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          <Card className="rounded-[1.5rem] border-slate-200 hover:shadow-lg transition-shadow bg-white overflow-hidden">
            <CardContent className="p-5">
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                <Layout className="h-5 w-5 text-primary" />
              </div>
              <h4 className="font-bold text-secondary mb-1 text-base">Dashboards Profissionais</h4>
              <p className="text-xs text-slate-600 leading-tight">
                Modelos com dashboards para visualizar informações com gráficos e indicadores sem precisar montar nada manualmente.
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-[1.5rem] border-slate-200 hover:shadow-lg transition-shadow bg-white overflow-hidden">
            <CardContent className="p-5">
              <div className="h-10 w-10 rounded-xl bg-orange-100 flex items-center justify-center mb-3">
                <FileText className="h-5 w-5 text-orange-600" />
              </div>
              <h4 className="font-bold text-secondary mb-1 text-base">Contratos em Word</h4>
              <p className="text-xs text-slate-600 leading-tight">
                Mais de 2.000 modelos de contratos prontos para adaptar, economizando tempo na criação de documentos jurídicos.
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-[1.5rem] border-slate-200 hover:shadow-lg transition-shadow bg-white overflow-hidden">
            <CardContent className="p-5">
              <div className="h-10 w-10 rounded-xl bg-blue-100 flex items-center justify-center mb-3">
                <Presentation className="h-5 w-5 text-blue-600" />
              </div>
              <h4 className="font-bold text-secondary mb-1 text-base">Arquivos PowerPoint</h4>
              <p className="text-xs text-slate-600 leading-tight">
                Mais de 2.000 arquivos editáveis para apresentações, propostas e reuniões com visual profissional.
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-[1.5rem] border-slate-200 hover:shadow-lg transition-shadow bg-white overflow-hidden">
            <CardContent className="p-5">
              <div className="h-10 w-10 rounded-xl bg-indigo-100 flex items-center justify-center mb-3">
                <Smartphone className="h-5 w-5 text-indigo-600" />
              </div>
              <h4 className="font-bold text-secondary mb-1 text-base">App Meu Fluxo</h4>
              <p className="text-xs text-slate-600 leading-tight">
                Acesse seu controle financeiro de onde estiver. O app abre tanto no celular quanto no computador para facilitar sua gestão.
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-[1.5rem] border-slate-200 hover:shadow-lg transition-shadow bg-white overflow-hidden">
            <CardContent className="p-5">
              <div className="h-10 w-10 rounded-xl bg-green-100 flex items-center justify-center mb-3">
                <HelpCircle className="h-5 w-5 text-green-600" />
              </div>
              <h4 className="font-bold text-secondary mb-1 text-base">Passo a Passo e Suporte</h4>
              <p className="text-xs text-slate-600 leading-tight">
                Inclui material explicativo e suporte para garantir que você consiga acessar e usar o material sem complicações.
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-[1.5rem] border-slate-200 hover:shadow-lg transition-shadow bg-white overflow-hidden">
            <CardContent className="p-5">
              <div className="h-10 w-10 rounded-xl bg-purple-100 flex items-center justify-center mb-3">
                <ShieldCheck className="h-5 w-5 text-purple-600" />
              </div>
              <h4 className="font-bold text-secondary mb-1 text-base">Teste com Segurança</h4>
              <p className="text-xs text-slate-600 leading-tight">
                Garantia de 7 dias no Básico e 14 dias no Premium. Teste as planilhas e decida com calma se elas fazem sentido para você.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Security Seals */}
        <div className="mt-16 text-center opacity-60 flex flex-wrap justify-center gap-8 grayscale">
          <img src="https://placehold.co/100x40?text=VISA" alt="Visa" className="h-8" />
          <img src="https://placehold.co/100x40?text=MASTERCARD" alt="Mastercard" className="h-8" />
          <img src="https://placehold.co/100x40?text=PIX" alt="PIX" className="h-8" />
          <img src="https://placehold.co/100x40?text=COMPRA+SEGURA" alt="Compra Segura" className="h-10" />
        </div>
      </div>
    </section>
  );
}
