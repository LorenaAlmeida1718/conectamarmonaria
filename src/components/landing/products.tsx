import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MessageCircle } from 'lucide-react';

export function Products() {
  const services = [
    {
      id: 'product-bancada',
      title: "Bancadas e Ilhas",
      desc: "Cozinhas funcionais e elegantes com acabamento de alto padrão. Perfeitas para gourmet e área interna.",
      category: "Cozinha"
    },
    {
      id: 'product-escada',
      title: "Escadas Esculpidas",
      desc: "O ponto focal da sua sala. Escadas com cortes precisos em diversos tons de mármore e granito.",
      category: "Arquitetura"
    },
    {
      id: 'product-mesa',
      title: "Pias e Mesas",
      desc: "Lavatórios esculpidos para banheiros e mesas personalizadas que são verdadeiras obras de arte.",
      category: "Personalizados"
    }
  ];

  return (
    <section id="servicos" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 font-headline">O que fazemos por você</h2>
          <p className="text-slate-600 text-lg">
            Da medição técnica à instalação final, cuidamos de cada detalhe para que sua pedra seja perfeita.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {services.map((service, i) => {
            const img = PlaceHolderImages.find(p => p.id === service.id);
            return (
              <Card key={i} className="overflow-hidden border-none shadow-xl rounded-[2.5rem] group bg-slate-50">
                <div className="relative h-72 w-full overflow-hidden">
                  {img && (
                    <Image
                      src={img.imageUrl}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  )}
                  <div className="absolute top-4 left-4">
                    <span className="bg-accent text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                      {service.category}
                    </span>
                  </div>
                </div>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                  <p className="text-slate-600 mb-8 leading-relaxed">
                    {service.desc}
                  </p>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-2xl h-14 font-bold" asChild>
                    <a href="https://wa.me/5599999999999">
                      <MessageCircle className="mr-2 h-5 w-5" /> Consultar Preço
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
