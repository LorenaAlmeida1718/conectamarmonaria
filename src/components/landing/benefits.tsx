import { ShieldCheck, Clock, Award, Hammer } from 'lucide-react';

export function Benefits() {
  const benefits = [
    {
      icon: <Award className="h-10 w-10 text-accent" />,
      title: "Pedras Selecionadas",
      desc: "Trabalhamos apenas com materiais de primeira linha, garantindo durabilidade e brilho eterno."
    },
    {
      icon: <Hammer className="h-10 w-10 text-accent" />,
      title: "Acabamento Fino",
      desc: "Cortes precisos e polimento artesanal que fazem a diferença no resultado final da sua obra."
    },
    {
      icon: <Clock className="h-10 w-10 text-accent" />,
      title: "Entrega Pontual",
      desc: "Respeitamos seu cronograma. Instalação rápida e limpa para você desfrutar do seu ambiente."
    },
    {
      icon: <ShieldCheck className="h-10 w-10 text-accent" />,
      title: "Garantia Total",
      desc: "Segurança de quem entende do assunto. Suporte completo desde o projeto até o pós-instalação."
    }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
              <div className="mb-6 group-hover:scale-110 transition-transform">{item.icon}</div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}