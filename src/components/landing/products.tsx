import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Check, MessageCircle } from 'lucide-react';

export function Products() {
  const services = [
    {
      id: 'service-kitchen',
      title: "Cozinhas & Gourmet",
      desc: "Bancadas e ilhas com acabamento premium para valorizar sua casa.",
      features: ["Pias esculpidas", "Balcões de ilha", "Áreas de lazer"]
    },
    {
      id: 'service-stairs',
      title: "Escadas & Soleiras",
      desc: "Escadas personalizadas que trazem elegância e durabilidade.",
      features: ["Escadas cascata", "Peitoris", "Soleiras sob medida"]
    },
    {
      id: 'service-bathroom',
      title: "Banheiros & Pias",
      desc: "Lavatórios e cubas esculpidas com design moderno.",
      features: ["Cubas esculpidas", "Nichos para box", "Bancadas"]
    }
  ];

  return (
    <section id="servicos" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-navy mb-6 uppercase italic">
            Nossos Serviços <br />
            <span className="text-primary not-italic">Em Mármore e Granito</span>
          </h2>
          <div className="w-24 h-2 bg-accent mx-auto mb-6"></div>
          <p className="text-lg text-slate-600 font-bold leading-relaxed">
            Trabalhamos com os melhores materiais para garantir que sua reforma seja impecável.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => {
            const img = PlaceHolderImages.find(p => p.id === service.id);
            return (
              <Card key={i} className="overflow-hidden border-2 border-slate-200 shadow-xl hover:border-primary transition-all rounded-[2rem] bg-white">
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
                  <div className="absolute top-4 left-4 bg-primary text-white px-4 py-1 rounded-full font-black text-xs">
                    SOB MEDIDA
                  </div>
                </div>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-black text-navy mb-4 uppercase">{service.title}</h3>
                  <p className="text-slate-600 mb-6 font-medium leading-relaxed">
                    {service.desc}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2 font-bold text-sm text-slate-700">
                        <Check className="h-4 w-4 text-primary" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <Button className="whatsapp-green w-full font-black h-14 rounded-xl text-lg shadow-lg" asChild>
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
