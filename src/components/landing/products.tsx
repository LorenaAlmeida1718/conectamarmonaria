import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MessageCircle, Check } from 'lucide-react';

export function Products() {
  const services = [
    {
      id: 'service-kitchen',
      title: "Cozinhas & Gourmet",
      desc: "Bancadas, pias e ilhas em granito ou sintéticos resistentes ao calor e manchas.",
      features: ["Pias com cuba", "Balcão Americano", "Área de Churrasco"]
    },
    {
      id: 'service-stairs',
      title: "Escadas e Pisos",
      desc: "Acabamento de alto padrão com cortes em 45 graus e brilho impecável.",
      features: ["Degraus Inteiros", "Soleiras", "Peitoris"]
    },
    {
      id: 'service-bathroom',
      title: "Banheiros e Cubas",
      desc: "Lavatórios esculpidos na própria pedra para um visual limpo e moderno.",
      features: ["Cubas Esculpidas", "Nichos para Box", "Prateleiras"]
    }
  ];

  return (
    <section id="servicos" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mb-16">
          <h2 className="text-5xl md:text-7xl font-black italic uppercase leading-none mb-4 text-chumbo">
            Nossos <span className="text-gold">Serviços</span>
          </h2>
          <div className="h-2 w-32 bg-gold mb-6"></div>
          <p className="text-xl font-bold text-slate-600 italic">
            Atendemos reformas residenciais e comerciais com projetos sob medida.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {services.map((service, i) => {
            const img = PlaceHolderImages.find(p => p.id === service.id);
            return (
              <Card key={i} className="overflow-hidden border-0 shadow-2xl rounded-none group bg-white border-b-8 border-gold/30 hover:border-gold transition-all duration-300">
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
                  <div className="absolute bottom-6 left-6">
                    <h3 className="text-white text-3xl font-black italic uppercase">{service.title}</h3>
                  </div>
                </div>
                <CardContent className="p-8">
                  <p className="text-slate-600 mb-6 font-bold leading-snug">
                    {service.desc}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-chumbo font-black text-sm uppercase italic">
                        <Check className="h-5 w-5 text-whatsapp-green" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full whatsapp-green h-16 text-lg font-black rounded-none uppercase italic transition-all hover:scale-[1.02]" asChild>
                    <a href="#">
                      <MessageCircle className="mr-2 h-6 w-6" /> PEDIR VALOR ESTIMADO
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