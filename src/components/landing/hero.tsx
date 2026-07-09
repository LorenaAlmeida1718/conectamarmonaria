import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MessageCircle, CheckCircle } from 'lucide-react';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-marble');

  return (
    <section className="relative pt-24 pb-16 lg:pt-40 lg:pb-32 overflow-hidden flex items-center bg-slate-50">
      <div className="absolute inset-0 z-0">
        {heroImage?.imageUrl && (
          <Image
            src={heroImage.imageUrl}
            alt="Marmoraria de Qualidade"
            fill
            className="object-cover brightness-[0.45]"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight mb-6 text-white font-headline">
            Marmoraria em Geral: <span className="text-white underline decoration-white/30">Qualidade e Preço Justo</span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-xl leading-relaxed">
            Fazemos pias de cozinha, lavatórios de banheiro, escadas, soleiras e mesas sob medida. Peça seu orçamento sem compromisso hoje mesmo!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <Button size="lg" className="whatsapp-green h-16 px-10 text-lg rounded-xl font-bold shadow-xl transition-all hover:scale-105 w-full sm:w-auto" asChild>
              <a href="#">
                <MessageCircle className="mr-3 h-6 w-6" /> ORÇAMENTO NO WHATSAPP
              </a>
            </Button>
            
            <div className="flex flex-col gap-1 text-white/80">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <CheckCircle className="h-4 w-4 text-[#25D366]" />
                Atendimento Rápido
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold">
                <CheckCircle className="h-4 w-4 text-[#25D366]" />
                Medição no Local
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
