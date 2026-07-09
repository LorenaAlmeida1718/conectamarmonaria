import { ShieldCheck, Clock, BadgePercent, Hammer } from 'lucide-react';

export function Benefits() {
  const items = [
    {
      icon: <ShieldCheck className="h-10 w-10" />,
      title: "Qualidade Garantida",
      desc: "Pedras selecionadas de primeira linha."
    },
    {
      icon: <BadgePercent className="h-10 w-10" />,
      title: "Preço Justo",
      desc: "O melhor custo-benefício da região."
    },
    {
      icon: <Clock className="h-10 w-10" />,
      title: "Entrega no Prazo",
      desc: "Respeitamos o cronograma da sua obra."
    },
    {
      icon: <Hammer className="h-10 w-10" />,
      title: "Mão de Obra Própria",
      desc: "Especialistas em instalação e acabamento."
    }
  ];

  return (
    <section className="py-20 bg-white border-b border-slate-100">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center group">
              <div className="mb-4 text-chumbo transition-transform group-hover:scale-110">
                {item.icon}
              </div>
              <h3 className="text-lg font-black uppercase italic mb-1">{item.title}</h3>
              <p className="text-slate-500 text-xs font-bold leading-tight uppercase tracking-tight">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}