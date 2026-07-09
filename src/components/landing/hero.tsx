import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MessageCircle, CheckCircle } from 'lucide-react';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-marble');

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-40 overflow-hidden flex items-center bg-chumbo text-white">
      <div className="absolute inset-0 z-0 opacity-30">
        {heroImage?.imageUrl && (
          <Image
            src={heroImage.imageUrl}
            alt="Marmoraria de Luxo"
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-chumbo via-chumbo/80 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/30 text-gold font-bold text-xs md:text-sm mb-8 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-whatsapp-green animate-pulse"></span>
            QUALIDADE E PREÇO JUSTO NO WHATSAPP
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-black leading-[0.85] mb-8 font-headline italic uppercase tracking-tighter">
            Marmoraria <br/>
            <span className="text-gold">Sob Medida</span>
          </h1>
          
          <p className="text-xl md:text-3xl text-white mb-12 max-w-2xl leading-tight font-bold italic">
            Pias, escadas, mesas e projetos personalizados com o melhor acabamento da região.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
            <Button size="lg" className="whatsapp-green h-20 px-12 text-xl rounded-2xl font-black shadow-[0_10px_40px_rgba(37,211,102,0.4)] transition-all hover:scale-105 w-full sm:w-auto uppercase italic" asChild>
              <a href="#">
                <MessageCircle className="mr-3 h-8 w-8" /> PEÇA SEU ORÇAMENTO GRÁTIS
              </a>
            </Button>
            
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 text-lg font-black text-white">
                <CheckCircle className="h-6 w-6 text-whatsapp" />
                Medição no Local
              </div>
              <div className="flex items-center gap-3 text-lg font-black text-white">
                <CheckCircle className="h-6 w-6 text-whatsapp" />
                Entrega Garantida
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 right-0 w-full h-24 bg-gradient-to-t from-background to-transparent z-10"></div>
    </section>
  );
}