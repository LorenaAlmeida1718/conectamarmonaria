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
      desc: "Pias, bancadas e ilhas em granito ou quartzo. Resistência e beleza para o seu dia a dia.",
      features: ["Pias com cuba embutida", "Balcões Gourmet", "Áreas de churrasco"]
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
    <section id="servicos" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl font-black mb-4 font-headline text-chumbo italic uppercase tracking-tighter">O que fazemos</h2>
            <div className="h-3 w-32 bg-gold mb-8"></div>
            <p className="text-slate-800 text-2xl font-black italic">
              Trabalhamos com Mármores, Granitos e Pedras Sintéticas.
            </p>
          </div>
          <Button variant="outline" className="border-4 border-chumbo text-chumbo font-black h-16 px-10 rounded-2xl hover:bg-chumbo hover:text-white transition-all text-lg uppercase italic" asChild>
            <a href="#contato">VER TUDO</a>
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {services.map((service, i) => {
            const img = PlaceHolderImages.find(p => p.id === service.id);
            return (
              <Card key={i} className="overflow-hidden border-0 shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-[2.5rem] group bg-white border-b-8 border-gold/40 hover:border-gold transition-all duration-300">
                <div className="relative h-80 w-full overflow-hidden">
                  {img && (
                    <Image
                      src={img.imageUrl}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 text-white font-black text-3xl italic uppercase tracking-tighter">{service.title}</div>
                </div>
                <CardContent className="p-10">
                  <p className="text-slate-600 mb-8 text-lg font-medium leading-snug">
                    {service.desc}
                  </p>
                  <ul className="space-y-4 mb-10">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-4 text-chumbo font-black text-base uppercase italic">
                        <Check className="h-6 w-6 text-whatsapp stroke-[4px]" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full whatsapp-green h-20 text-xl font-black rounded-2xl shadow-xl shadow-whatsapp-green/20 uppercase italic transition-transform hover:scale-[1.02]" asChild>
                    <a href="#">
                      <MessageCircle className="mr-2 h-7 w-7" /> ORÇAMENTO AGORA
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