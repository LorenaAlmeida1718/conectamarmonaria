import { Gem, Hammer, Clock, Heart } from 'lucide-react';

export function Benefits() {
  const benefits = [
    {
      icon: <Gem className="h-10 w-10 text-accent" />,
      title: "Materiais Nobres",
      desc: "Selecionamos as melhores chapas de mármores, granitos e quartzos para garantir um visual eterno e durável."
    },
    {
      icon: <Hammer className="h-10 w-10 text-accent" />,
      title: "Corte e Acabamento",
      desc: "Nossos artesãos utilizam tecnologia de ponta para cortes milimétricos e acabamentos esculpidos à mão."
    },
    {
      icon: <Clock className="h-10 w-10 text-accent" />,
      title: "Entrega e Instalação",
      desc: "Comprometimento real com o seu prazo. Equipe própria para uma instalação limpa, rápida e segura."
    },
    {
      icon: <Heart className="h-10 w-10 text-accent" />,
      title: "Seu Sonho, Nossa Meta",
      desc: "Cada projeto é único. Atendimento consultivo para escolher a pedra perfeita para o seu estilo de vida."
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="marble-texture absolute inset-0"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {benefits.map((item, i) => (
            <div key={i} className="group">
              <div className="mb-6 inline-block p-4 rounded-3xl bg-slate-50 group-hover:bg-accent/10 transition-colors">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed text-lg">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}