import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Check, MessageCircle, Star } from 'lucide-react';

export function Products() {
  const services = [
    {
      id: 'product-siena',
      title: "Balcão Branco Siena",
      desc: "Granito Branco Siena com acabamento impecável para sua cozinha ou área gourmet.",
      features: ["Resistência alta", "Brilho intenso", "Instalação inclusa"]
    },
    {
      id: 'product-gabriel',
      title: "Pia São Gabriel",
      desc: "O clássico Granito Preto São Gabriel acompanhado de Cuba Gourmet de luxo.",
      features: ["Cuba Gourmet inclusa", "Design moderno", "Fácil limpeza"]
    },
    {
      id: 'product-itaunas',
      title: "Pia Branco Itaúnas",
      desc: "Pia de cozinha em Granito Branco Itaúnas, ideal para ambientes claros e clean.",
      features: ["Acabamento Premium", "Medição gratuita", "Preço de fábrica"]
    },
    {
      id: 'product-quartzo',
      title: "Pia Quartzo Branco",
      desc: "O máximo do luxo e sofisticação com o Quartzo Branco puro e resistente.",
      features: ["Superfície Lisa", "Zero porosidade", "Estética de elite"]
    }
  ];

  return (
    <section id="servicos" className="py-12 md:py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 md:mb-16 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent text-primary rounded-full font-black text-[10px] mb-3 md:mb-4 uppercase">
            <Star className="h-3 w-3 fill-primary" /> Os Mais Pedidos
          </div>
          <h2 className="text-2xl md:text-5xl font-black text-primary mb-4 md:mb-6 uppercase italic leading-tight">
            Nossos Destaques <br />
            <span className="text-slate-800 not-italic">Qualidade e Preço Justo</span>
          </h2>
          <div className="w-16 md:w-24 h-1.5 md:h-2 bg-accent mx-auto mb-4 md:mb-6"></div>
          <p className="text-base md:text-lg text-slate-600 font-bold leading-relaxed px-2">
            Trabalhamos com as melhores pedras do mercado para garantir um resultado impecável no seu projeto.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
                    PROMOÇÃO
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
