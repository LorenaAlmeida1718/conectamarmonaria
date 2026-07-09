import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MessageCircle, Check } from 'lucide-react';

export function Products() {
  const services = [
    {
      id: 'product-bancada',
      title: "Cozinhas e Áreas Gourmet",
      desc: "Pias, bancadas e ilhas em granito ou quartzo. Resistência e beleza para o dia a dia.",
      features: ["Pias com cuba embutida", "Balcões", "Áreas de churrasco"]
    },
    {
      id: 'product-escada',
      title: "Escadas e Soleiras",
      desc: "Escadas completas com acabamento de primeira. Fazemos também soleiras e peitoris.",
      features: ["Corte em 45 graus", "Acabamento boleado", "Soleiras sob medida"]
    },
    {
      id: 'product-mesa',
      title: "Banheiros e Lavatórios",
      desc: "Pias esculpidas e lavatórios personalizados que valorizam o seu ambiente.",
      features: ["Pias esculpidas", "Nichos para box", "Tampos de mármore"]
    }
  ];

  return (
    <section id="servicos" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-6 font-headline text-primary italic">O que fazemos</h2>
          <p className="text-slate-600 text-lg">
            Trabalhamos com Mármores, Granitos e Pedras Sintéticas para todos os tipos de projetos residenciais.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {services.map((service, i) => {
            const img = PlaceHolderImages.find(p => p.id === service.id);
            return (
              <Card key={i} className="overflow-hidden border border-slate-200 shadow-sm rounded-2xl group bg-white">
                <div className="relative h-64 w-full overflow-hidden">
                  {img && (
                    <Image
                      src={img.imageUrl}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                </div>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-3 text-primary">{service.title}</h3>
                  <p className="text-slate-500 mb-6 text-sm">
                    {service.desc}
                  </p>
                  <ul className="space-y-2 mb-8">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-slate-700 font-medium text-xs">
                        <Check className="h-4 w-4 text-[#25D366]" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full whatsapp-green h-12 font-bold rounded-lg" asChild>
                    <a href="#">
                      <MessageCircle className="mr-2 h-4 w-4" /> VER PREÇOS NO WHATSAPP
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
