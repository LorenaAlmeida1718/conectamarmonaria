
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { MessageCircle, CheckCircle, Star } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const bgImg = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <section className="relative pt-32 pb-16 md:pt-48 md:pb-32 bg-navy overflow-hidden">
      {/* Background Image with Overlay */}
      {bgImg && (
        <div className="absolute inset-0 z-0">
          <Image
            src={bgImg.imageUrl}
            alt="Marmoraria Background"
            fill
            className="object-cover opacity-20"
            priority
            unoptimized={bgImg.imageUrl.includes('imgur')}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent"></div>
        </div>
      )}
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/10 skew-x-12 transform translate-x-1/4 hidden lg:block"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-1 bg-accent text-primary rounded-full font-black text-xs md:text-sm mb-6 shadow-xl uppercase tracking-wider">
            <Star className="h-4 w-4 fill-primary" /> Qualidade e Preço Justo
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-black text-white leading-[1] mb-6 drop-shadow-lg">
            Marmoraria e Granitos <br />
            <span className="text-gold italic uppercase">Sob Medida</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-white/90 mb-10 max-w-2xl font-bold leading-tight">
            Pias, escadas, bancadas e mesas personalizadas. O melhor acabamento para sua reforma com medição gratuita no local.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
            <Button size="lg" className="whatsapp-green h-auto min-h-[4rem] md:min-h-[5rem] py-4 px-10 text-lg md:text-2xl font-black rounded-xl w-full sm:w-auto shadow-[0_10px_40px_rgba(37,211,102,0.4)] transition-transform hover:scale-105 whitespace-normal text-center flex items-center justify-center" asChild>
              <a href="#">
                <MessageCircle className="mr-3 h-7 w-7 md:h-8 md:w-8 shrink-0" /> SOLICITAR ORÇAMENTO GRÁTIS
              </a>
            </Button>
            
            <div className="flex flex-col text-white gap-2">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 md:h-6 md:w-6 text-gold" />
                <span className="font-black uppercase text-xs md:text-base">Medição Grátis no Local</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 md:h-6 md:w-6 text-gold" />
                <span className="font-black uppercase text-xs md:text-base">Instalação Rápida</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
