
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
    <section id="servicos" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1 bg-accent text-primary rounded-full font-black text-xs mb-4 uppercase">
            <Star className="h-3 w-3 fill-primary" /> Os Mais Pedidos
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-primary mb-6 uppercase italic leading-none">
            Nossos Destaques <br />
            <span className="text-slate-800 not-italic">Qualidade e Preço Justo</span>
          </h2>
          <div className="w-24 h-2 bg-accent mx-auto mb-6"></div>
          <p className="text-lg text-slate-600 font-bold leading-relaxed">
            Trabalhamos com as melhores pedras do mercado para garantir um resultado impecável no seu projeto.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const img = PlaceHolderImages.find(p => p.id === service.id);
            return (
              <Card key={i} className="overflow-hidden border-2 border-slate-200 shadow-xl hover:border-primary transition-all rounded-[2rem] bg-white flex flex-col">
                <div className="relative h-56 w-full bg-slate-200">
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
                  <div className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-lg font-black text-[10px] uppercase">
                    PROMOÇÃO
                  </div>
                </div>
                <CardContent className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-black text-primary mb-3 uppercase leading-tight">{service.title}</h3>
                  <p className="text-slate-600 mb-6 font-medium text-sm leading-relaxed flex-grow">
                    {service.desc}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2 font-bold text-xs text-slate-700">
                        <Check className="h-4 w-4 text-primary" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <Button className="whatsapp-green w-full font-black h-auto py-4 rounded-xl text-sm shadow-lg group flex items-center justify-center whitespace-normal" asChild>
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
