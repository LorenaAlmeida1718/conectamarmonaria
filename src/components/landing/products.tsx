import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Check } from 'lucide-react';

export function Products() {
  const services = [
    {
      id: 'service-kitchen',
      title: "Cozinhas & Gourmet",
      desc: "Bancadas, ilhas e balcões com acabamento de alta qualidade para sua casa.",
      features: ["Pias esculpidas", "Balcões de ilha", "Áreas de churrasco"]
    },
    {
      id: 'service-stairs',
      title: "Escadas & Soleiras",
      desc: "Escadas personalizadas e soleiras que trazem beleza e resistência.",
      features: ["Escadas cascata", "Peitoris", "Soleiras sob medida"]
    },
    {
      id: 'service-bathroom',
      title: "Banheiros & Pias",
      desc: "Lavatórios e cubas esculpidas com design moderno e sob medida.",
      features: ["Cubas esculpidas", "Nichos para box", "Bancadas de banheiro"]
    }
  ];

  return (
    <section id="servicos" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-navy mb-4">
            Nossos Serviços
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto font-medium">
            Trabalhamos com materiais de primeira linha e mão de obra especializada para garantir o melhor resultado para sua obra.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => {
            const img = PlaceHolderImages.find(p => p.id === service.id);
            return (
              <Card key={i} className="overflow-hidden border-slate-200 shadow-lg hover:shadow-xl transition-shadow rounded-xl">
                <div className="relative h-64 w-full">
                  {img && (
                    <Image
                      src={img.imageUrl}
                      alt={service.title}
                      fill
                      className="object-cover"
                      data-ai-hint={img.imageHint}
                    />
                  )}
                </div>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-navy mb-4">{service.title}</h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {service.desc}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2 font-semibold text-sm text-slate-700">
                        <Check className="h-4 w-4 text-navy" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full bg-navy hover:bg-navy/90 text-white font-bold h-12 rounded-lg" asChild>
                    <a href="#">PEDIR VALOR AGORA</a>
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
