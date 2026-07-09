import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MessageCircle, CheckCircle2 } from 'lucide-react';

export function Products() {
  const services = [
    {
      id: 'product-bancada',
      title: "Cozinhas e Ilhas",
      desc: "A área gourmet que você sempre quis. Resistência térmica e facilidade de limpeza com um visual luxuoso.",
      features: ["Bancadas em Quartzo", "Ilhas Gourmet", "Cubas Esculpidas"]
    },
    {
      id: 'product-escada',
      title: "Escadas de Luxo",
      desc: "Transforme sua escada em uma obra de arte arquitetônica. Segurança e imponência para sua sala.",
      features: ["Degraus em Mármore", "Rodapés Embutidos", "Acabamento em 45°"]
    },
    {
      id: 'product-mesa',
      title: "Banheiros e Mesas",
      desc: "Pias esculpidas e tampos de mesa que elevam o padrão de sofisticação de qualquer ambiente.",
      features: ["Pias de Banheiro", "Mesas de Jantar", "Painéis Decorativos"]
    }
  ];

  return (
    <section id="servicos" className="py-32 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 font-headline text-primary">Transformamos Pedras em <span className="text-accent italic">Soluções</span></h2>
          <p className="text-slate-600 text-xl leading-relaxed">
            Seja para uma reforma residencial ou um projeto comercial, entregamos o requinte e a durabilidade que só as pedras naturais oferecem.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {services.map((service, i) => {
            const img = PlaceHolderImages.find(p => p.id === service.id);
            return (
              <Card key={i} className="overflow-hidden border-none shadow-2xl rounded-[2rem] group bg-white">
                <div className="relative h-80 w-full overflow-hidden">
                  {img && (
                    <Image
                      src={img.imageUrl}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <CardContent className="p-10">
                  <h3 className="text-3xl font-bold mb-6 text-primary">{service.title}</h3>
                  <p className="text-slate-600 mb-8 text-lg leading-relaxed">
                    {service.desc}
                  </p>
                  <ul className="space-y-3 mb-10">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-slate-700 font-medium">
                        <CheckCircle2 className="h-5 w-5 text-accent" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-2xl h-16 text-lg font-bold shadow-lg" asChild>
                    <a href="#">
                      <MessageCircle className="mr-2 h-6 w-6" /> Consultar Projeto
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