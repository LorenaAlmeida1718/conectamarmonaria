import { 
  CheckCircle2, 
  UserCheck, 
  Store, 
  Wallet, 
  Package, 
  Smartphone, 
  CreditCard, 
  Zap, 
  Layout, 
  GraduationCap,
  BarChart3,
  FileSpreadsheet,
  Users
} from 'lucide-react';

export function ForWhom() {
  const targetProfiles = [
    {
      icon: <UserCheck className="h-6 w-6 text-primary" />,
      text: "Você é MEI, autônomo ou pequeno empreendedor que precisa de ordem."
    },
    {
      icon: <Store className="h-6 w-6 text-primary" />,
      text: "Você tem loja, delivery, prestação de serviço ou vende produtos online."
    },
    {
      icon: <Wallet className="h-6 w-6 text-primary" />,
      text: "Você quer organizar melhor seu dinheiro e saber para onde ele está indo."
    },
    {
      icon: <Package className="h-6 w-6 text-primary" />,
      text: "Você precisa controlar vendas, estoque ou clientes de forma eficiente."
    },
    {
      icon: <Smartphone className="h-6 w-6 text-primary" />,
      text: "Você vive anotando tudo no caderno, bloco de notas ou em grupos de WhatsApp."
    },
    {
      icon: <CreditCard className="h-6 w-6 text-primary" />,
      text: "Você não quer ficar preso a mensalidades de sistemas caros e complexos."
    },
    {
      icon: <BarChart3 className="h-6 w-6 text-primary" />,
      text: "Você quer dashboards profissionais para analisar seus resultados rapidamente."
    },
    {
      icon: <Users className="h-6 w-6 text-primary" />,
      text: "Você quer profissionalizar a imagem do seu negócio perante seus clientes."
    },
    {
      icon: <GraduationCap className="h-6 w-6 text-primary" />,
      text: "Você é estudante ou concurseiro e precisa de cronogramas e organização."
    },
    {
      icon: <FileSpreadsheet className="h-6 w-6 text-primary" />,
      text: "Você quer modelos prontos para editar e usar imediatamente sem erro."
    },
    {
      icon: <Zap className="h-6 w-6 text-primary" />,
      text: "Você gosta de resolver as coisas de forma prática e pular a parte chata."
    },
    {
      icon: <Layout className="h-6 w-6 text-primary" />,
      text: "Você não tem tempo (nem paciência) para aprender fórmulas complexas."
    }
  ];

  return (
    <section className="py-24 bg-background border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-headline font-bold text-white mb-6">
              Esse pack é exatamente para você se…
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Nossa solução foi desenhada para facilitar a vida de quem precisa de resultados rápidos e organização profissional.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {targetProfiles.map((item, i) => (
              <div 
                key={i} 
                className="bg-white/5 p-6 rounded-3xl border border-white/10 shadow-lg flex flex-col gap-5 hover:border-primary/40 hover:bg-white/[0.07] transition-all group"
              >
                <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <p className="text-white/90 font-medium leading-relaxed text-base">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
             <div className="inline-block px-8 py-4 rounded-2xl bg-primary/10 border border-primary/30">
               <p className="text-primary font-bold italic text-lg md:text-xl">
                  "A proposta é justamente facilitar sua vida com modelos já estruturados."
               </p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
