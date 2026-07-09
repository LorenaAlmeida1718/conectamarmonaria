import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Check, MessageCircle, Star } from 'lucide-react';

export function Products() {
  const services = [
    {
      id: 'product-gabriel',
      title: "Pias e Bancadas Sob Medida",
      desc: "O corte e acabamento perfeitos para a sua cozinha ou banheiro, executados com precisão para o seu ambiente.",
      features: ["Corte de alta precisão", "Medição gratuita", "Acabamento premium"]
    },
    {
      id: 'product-siena',
      title: "Escadas Feitas Sob Medida",
      desc: "Transforme a sua escada no grande destaque da casa com um revestimento resistente, feito exclusivamente para você.",
      features: ["Alta resistência", "Design exclusivo", "Revestimento impecável"]
    },
    {
      id: 'product-quartzo',
      title: "Mesas e Projetos Especiais",
      desc: "Executamos a sua ideia com a melhor qualidade. Peças exclusivas e sob medida para finalizar a sua obra do jeito que você imaginou.",
      features: ["Peças exclusivas", "Qualidade garantida", "Projetos sob medida"]
    }
  ];

  return (
    <section id="servicos" className="py-12 md:py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 md:mb-16 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent text-primary rounded-full font-black text-[10px] mb-3 md:mb-4 uppercase">
            <Star className="h-3 w-3 fill-primary" /> Nossos Serviços
          </div>
          <h2 className="text-2xl md:text-5xl font-black text-primary mb-4 md:mb-6 uppercase italic leading-tight">
            O Acabamento Perfeito <br />
            <span className="text-slate-800 not-italic">Para a Sua Casa</span>
          </h2>
          <div className="w-16 md:w-24 h-1.5 md:h-2 bg-accent mx-auto mb-4 md:mb-6"></div>
          <p className="text-base md:text-lg text-slate-600 font-bold leading-relaxed px-2">
            Executamos o seu projeto sob medida com precisão, beleza e alta durabilidade.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {services.map((service, i) => {
            const img = PlaceHolderImages.find(p => p.id === service.id);
            return (
              <Card key={i} className="overflow-hidden border-2 border-slate-200 shadow-xl hover:border-primary transition-all rounded-[1.5rem] md:rounded-[2rem] bg-white flex flex-col">
                <div className="relative h-48 md:h-56 w-full bg-slate-200">
                  {img && (
                    <Image
                      src={img.imageUrl}
                      alt={service.title}
                      fill
                      className="object-cover"
                      data-ai-hint={img.imageHint}
                      unoptimized={img.imageUrl.includes('imgur')}
                    />
                  )}
                  <div className="absolute top-3 left-3 bg-primary text-white px-2 py-0.5 rounded-md font-black text-[8px] md:text-[10px] uppercase">
                    SOB MEDIDA
                  </div>
                </div>
                <CardContent className="p-5 md:p-6 flex flex-col flex-grow">
                  <h3 className="text-lg md:text-xl font-black text-primary mb-2 md:mb-3 uppercase leading-tight">{service.title}</h3>
                  <p className="text-slate-600 mb-4 md:mb-6 font-medium text-xs md:text-sm leading-relaxed flex-grow">
                    {service.desc}
                  </p>
                  <ul className="space-y-1.5 md:space-y-2 mb-6">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2 font-bold text-[10px] md:text-xs text-slate-700">
                        <Check className="h-3.5 w-3.5 md:h-4 md:w-4 text-primary shrink-0" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <Button className="whatsapp-green w-full font-black h-auto py-3 md:py-4 rounded-xl text-xs md:text-sm shadow-lg group flex items-center justify-center whitespace-normal" asChild>
                    <a href="#">
                      <MessageCircle className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform shrink-0" /> SOLICITAR ORÇAMENTO GRÁTIS
                    </a>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
