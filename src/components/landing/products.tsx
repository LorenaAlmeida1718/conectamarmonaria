import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Check, ArrowRight } from 'lucide-react';

export function Products() {
  const services = [
    {
      id: 'service-kitchen',
      title: "Cozinhas & Áreas Gourmet",
      desc: "Bancadas e ilhas resistentes com acabamento impecável em 45 graus.",
      features: ["Pias esculpidas", "Balcões", "Áreas de churrasco"]
    },
    {
      id: 'service-stairs',
      title: "Escadas & Revestimentos",
      desc: "Degraus inteiros e soleiras que valorizam cada metro quadrado do seu imóvel.",
      features: ["Escadas cascata", "Peitoris", "Rodapés"]
    },
    {
      id: 'service-bathroom',
      title: "Banheiros & Lavatórios",
      desc: "Cubas esculpidas na própria pedra para um visual moderno e sofisticado.",
      features: ["Cubas de semi-encaixe", "Nichos de box", "Prateleiras"]
    }
  ];

  return (
    <section id="servicos" className="py-32 bg-white text-luxury-dark">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-4">
              Nossos Serviços <br/><span className="text-gold italic">Sob Medida</span>
            </h2>
            <div className="section-divider"></div>
            <p className="text-lg text-slate-500 font-medium">
              Especialistas em transformar blocos brutos em obras de arte para sua residência ou comércio.
            </p>
          </div>
          <Button variant="outline" className="border-gold text-gold hover:bg-gold hover:text-white rounded-full h-12 px-8 font-bold" asChild>
            <a href="#">VER GALERIA COMPLETA <ArrowRight className="ml-2 h-4 w-4" /></a>
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {services.map((service, i) => {
            const img = PlaceHolderImages.find(p => p.id === service.id);
            return (
              <Card key={i} className="group overflow-hidden border-0 shadow-xl rounded-2xl bg-white hover:-translate-y-2 transition-all duration-500">
                <div className="relative h-80 w-full overflow-hidden">
                  {img && (
                    <Image
                      src={img.imageUrl}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  )}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                </div>
                <CardContent className="p-10">
                  <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                  <p className="text-slate-500 mb-8 leading-relaxed">
                    {service.desc}
                  </p>
                  <ul className="space-y-4 mb-10">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-3 font-semibold text-sm uppercase tracking-wider text-slate-700">
                        <Check className="h-5 w-5 text-gold" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full bg-luxury-dark text-white h-14 rounded-full font-bold transition-all hover:bg-gold" asChild>
                    <a href="#">PEDIR ORÇAMENTO AGORA</a>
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