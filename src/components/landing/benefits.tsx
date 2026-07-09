import { Hammer, Wallet, Clock, ShieldCheck } from 'lucide-react';

export function Benefits() {
  const benefits = [
    {
      icon: <Wallet className="h-10 w-10 text-primary" />,
      title: "Preço Justo",
      desc: "Cobramos o valor correto pelo serviço, garantindo o melhor custo-benefício da região."
    },
    {
      icon: <ShieldCheck className="h-10 w-10 text-primary" />,
      title: "Qualidade Garantida",
      desc: "Trabalhamos apenas com pedras selecionadas e acabamento impecável em cada peça."
    },
    {
      icon: <Clock className="h-10 w-10 text-primary" />,
      title: "Entrega no Prazo",
      desc: "Respeitamos o cronograma da sua obra. Combinou, tá entregue."
    },
    {
      icon: <Hammer className="h-10 w-10 text-primary" />,
      title: "Mão de Obra Própria",
      desc: "Equipe experiente que cuida desde a medição até a instalação final com limpeza."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {benefits.map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="mb-4 text-primary">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-2 text-primary">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
