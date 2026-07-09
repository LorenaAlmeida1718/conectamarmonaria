import { ShieldCheck, Clock, BadgePercent, Hammer } from 'lucide-react';

export function Benefits() {
  const items = [
    {
      icon: <ShieldCheck className="h-10 w-10 text-primary" />,
      title: "Alta Qualidade",
      desc: "Pedras selecionadas."
    },
    {
      icon: <BadgePercent className="h-10 w-10 text-primary" />,
      title: "Preço Justo",
      desc: "Direto da fábrica."
    },
    {
      icon: <Clock className="h-10 w-10 text-primary" />,
      title: "Entrega Rápida",
      desc: "Respeito ao prazo."
    },
    {
      icon: <Hammer className="h-10 w-10 text-primary" />,
      title: "Instalação",
      desc: "Mão de obra própria."
    }
  ];

  return (
    <section className="py-12 bg-white border-b-4 border-slate-200">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {items.map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center p-4 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm transition-all hover:shadow-md">
              <div className="mb-4 transition-transform group-hover:scale-110">
                {item.icon}
              </div>
              <h3 className="text-lg font-black text-navy uppercase leading-none mb-2">{item.title}</h3>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
