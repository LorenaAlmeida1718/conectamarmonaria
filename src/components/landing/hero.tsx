import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MessageCircle, CheckCircle } from 'lucide-react';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-marble');

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-40 overflow-hidden flex items-center bg-chumbo text-white">
      <div className="absolute inset-0 z-0 opacity-40">
        {heroImage?.imageUrl && (
          <Image
            src={heroImage.imageUrl}
            alt="Marmoraria de Luxo"
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-chumbo/90 via-chumbo/60 to-chumbo"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-gold font-bold text-sm mb-6 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-whatsapp-green animate-pulse"></span>
            ORÇAMENTO RÁPIDO NO WHATSAPP
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] mb-8 font-headline italic uppercase tracking-tighter">
            Marmoraria em Geral: <br/>
            <span className="text-gold">Qualidade e Preço Justo</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl leading-relaxed font-medium">
            Pias de cozinha, lavatórios de banheiro, escadas, soleiras e mesas sob medida. Transformamos sua casa com o melhor acabamento da região.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
            <Button size="lg" className="whatsapp-green h-20 px-12 text-xl rounded-2xl font-black shadow-[0_0_30px_rgba(37,211,102,0.4)] transition-all hover:scale-105 w-full sm:w-auto uppercase italic" asChild>
              <a href="#">
                <MessageCircle className="mr-3 h-8 w-8" /> PEÇA SEU ORÇAMENTO GRÁTIS
              </a>
            </Button>
            
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-3 text-lg font-bold text-white/90">
                <CheckCircle className="h-6 w-6 text-whatsapp" />
                Medição no Local
              </div>
              <div className="flex items-center gap-3 text-lg font-bold text-white/90">
                <CheckCircle className="h-6 w-6 text-whatsapp" />
                Entrega Garantida
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}