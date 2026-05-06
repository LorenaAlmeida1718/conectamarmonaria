import { CheckCircle2, UserCheck, Store, Wallet, Package, Smartphone, CreditCard, Zap, Layout, GraduationCap } from 'lucide-react';

export function ForWhom() {
  const targetProfiles = [
    {
      icon: <UserCheck className="h-6 w-6 text-primary" />,
      text: "Você é MEI, autônomo ou pequeno empreendedor."
    },
    {
      icon: <Store className="h-6 w-6 text-primary" />,
      text: "Você tem loja, delivery, prestação de serviço ou vende online."
    },
    {
      icon: <Wallet className="h-6 w-6 text-primary" />,
      text: "Você quer organizar melhor seu dinheiro."
    },
    {
      icon: <Package className="h-6 w-6 text-primary" />,
      text: "Você precisa controlar vendas, estoque ou clientes."
    },
    {
      icon: <Smartphone className="h-6 w-6 text-primary" />,
      text: "Você vive anotando tudo no caderno, bloco de notas ou WhatsApp."
    },
    {
      icon: <CreditCard className="h-6 w-6 text-primary" />,
      text: "Você não quer pagar mensalidade por sistemas caros."
    },
    {
      icon: <Zap className="h-6 w-6 text-primary" />,
      text: "Você gosta de resolver as coisas de forma prática."
    },
    {
      icon: <Layout className="h-6 w-6 text-primary" />,
      text: "Você quer modelos prontos para editar e usar."
    },
    {
      icon: <GraduationCap className="h-6 w-6 text-primary" />,
      text: "Você não precisa ser especialista em Excel."
    }
  ];

  return (
    <section className="py-24 bg-background border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-white mb-4">
              Esse pack é para você se…
            </h2>
            <p className="text-lg text-muted-foreground">
              A proposta é justamente facilitar sua vida com modelos já estruturados.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {targetProfiles.map((item, i) => (
              <div 
                key={i} 
                className="bg-white/5 p-6 rounded-2xl border border-white/10 shadow-sm flex flex-col gap-4 hover:border-primary/30 transition-all"
              >
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                  {item.icon}
                </div>
                <p className="text-white/80 font-medium leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
             <p className="text-primary font-bold italic text-lg">
                "A proposta é justamente facilitar sua vida com modelos já estruturados."
             </p>
          </div>
        </div>
      </div>
    </section>
  );
}