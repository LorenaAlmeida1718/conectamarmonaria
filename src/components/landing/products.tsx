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
            <h2 className="text-4xl md:text-6xl font-black mb-4 font-headline text-chumbo italic uppercase tracking-tighter">O que fazemos</h2>
            <div className="h-2 w-24 bg-gold mb-6"></div>
            <p className="text-slate-600 text-xl font-medium">
              Trabalhamos com Mármores, Granitos e Pedras Sintéticas para todos os tipos de projetos residenciais.
            </p>
          </div>
          <Button variant="outline" className="border-2 border-chumbo text-chumbo font-black h-14 px-8 rounded-xl hover:bg-chumbo hover:text-white transition-all" asChild>
            <a href="#contato">VER TODOS OS SERVIÇOS</a>
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {services.map((service, i) => {
            const img = PlaceHolderImages.find(p => p.id === service.id);
            return (
              <Card key={i} className="overflow-hidden border-0 shadow-2xl rounded-3xl group bg-white border-b-8 border-gold/20">
                <div className="relative h-72 w-full overflow-hidden">
                  {img && (
                    <Image
                      src={img.imageUrl}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 text-white font-black text-2xl italic uppercase">{service.title}</div>
                </div>
                <CardContent className="p-8">
                  <p className="text-slate-500 mb-8 text-base leading-relaxed">
                    {service.desc}
                  </p>
                  <ul className="space-y-3 mb-10">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-chumbo font-bold text-sm">
                        <Check className="h-5 w-5 text-whatsapp" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full whatsapp-green h-16 text-lg font-black rounded-2xl shadow-lg" asChild>
                    <a href="#">
                      <MessageCircle className="mr-2 h-6 w-6" /> ORÇAMENTO NO WHATSAPP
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