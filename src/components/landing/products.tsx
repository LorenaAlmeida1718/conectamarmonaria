import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MessageCircle, CheckCircle2, MoveRight } from 'lucide-react';

export function Products() {
  const services = [
    {
      id: 'product-bancada',
      title: "Cozinhas e Ilhas",
      desc: "O coração da casa com a nobreza do quartzo e granito. Resistência total a manchas e calor.",
      features: ["Bancadas em Quartzo", "Ilhas Integradas", "Cubas Esculpidas"]
    },
    {
      id: 'product-escada',
      title: "Escadas de Elite",
      desc: "Transforme sua escada em uma escultura arquitetônica. Cortes em 45° perfeitos e polimento espelhado.",
      features: ["Mármores Nobres", "Rodapés Embutidos", "Iluminação LED Oculta"]
    },
    {
      id: 'product-mesa',
      title: "Banheiros e Mesas",
      desc: "Pias esculpidas e tampos de mesa que são verdadeiras joias. Design exclusivo para sua área social.",
      features: ["Lavatórios Luxo", "Mesas de Jantar", "Nichos Organizados"]
    }
  ];

  return (
    <section id="servicos" className="py-32 bg-white relative overflow-hidden">
      <div className="marble-texture absolute inset-0"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-accent font-bold tracking-[0.3em] uppercase text-sm mb-4 block">Nossa Expertise</span>
          <h2 className="text-4xl md:text-6xl font-black mb-8 font-headline text-primary">Soluções Sob <span className="text-gold italic">Medida</span></h2>
          <p className="text-slate-500 text-xl leading-relaxed">
            Unimos a força das pedras naturais à precisão da tecnologia para criar ambientes inesquecíveis.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {services.map((service, i) => {
            const img = PlaceHolderImages.find(p => p.id === service.id);
            return (
              <Card key={i} className="overflow-hidden border-none shadow-[0_20px_50px_rgba(0,0,0,0.05)] rounded-[2.5rem] group bg-white hover:shadow-2xl transition-all duration-500">
                <div className="relative h-72 w-full overflow-hidden">
                  {img && (
                    <Image
                      src={img.imageUrl}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-1000"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                    <span className="text-white font-bold flex items-center gap-2">Ver detalhes <MoveRight className="h-4 w-4" /></span>
                  </div>
                </div>
                <CardContent className="p-10">
                  <h3 className="text-2xl font-bold mb-4 text-primary">{service.title}</h3>
                  <p className="text-slate-500 mb-8 leading-relaxed">
                    {service.desc}
                  </p>
                  <ul className="space-y-3 mb-10">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-slate-700 font-semibold text-sm">
                        <CheckCircle2 className="h-5 w-5 text-accent" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full bg-primary hover:bg-accent text-white rounded-2xl h-14 font-bold transition-colors" asChild>
                    <a href="#">
                      <MessageCircle className="mr-2 h-5 w-5" /> CONSULTAR PREÇO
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