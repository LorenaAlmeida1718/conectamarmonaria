import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { MessageCircle, CheckCircle, Star } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const bgImg = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <section className="relative pt-24 pb-12 md:pt-48 md:pb-32 bg-navy overflow-hidden flex items-center justify-center min-h-[80vh]">
      {/* Background Image with Overlay */}
      {bgImg && (
        <div className="absolute inset-0 z-0">
          <Image
            src={bgImg.imageUrl}
            alt="Marmoraria Background"
            fill
            className="object-cover opacity-30"
            priority
            unoptimized={bgImg.imageUrl.includes('imgur')}
          />
          <div className="absolute inset-0 bg-navy/60 backdrop-blur-[2px]"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/40"></div>
        </div>
      )}
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent text-primary rounded-full font-black text-[10px] md:text-sm mb-6 md:mb-8 shadow-2xl uppercase tracking-wider animate-fade-in">
            <Star className="h-3 w-3 md:h-4 md:w-4 fill-primary" /> Qualidade e Preço Justo
          </div>
          
          <h1 className="text-3xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] md:leading-[1] mb-6 md:mb-8 drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)]">
            Mármores e Pedras <br />
            <span className="text-gold italic uppercase">Sob Medida</span> <br />
            Para a Sua Reforma.
          </h1>
          
          <p className="text-base md:text-2xl text-white/90 mb-10 md:mb-14 max-w-3xl font-bold leading-tight">
            Qualidade direto da marmoraria para o seu projeto. Realizamos medição gratuita no local ou, se preferir, envie as medidas do seu espaço para o orçamento.
          </p>
          
          <div className="flex flex-col items-center gap-8 w-full">
            <Button size="lg" className="whatsapp-green h-auto min-h-[4.5rem] py-4 px-8 md:px-16 text-lg md:text-3xl font-black rounded-2xl w-full sm:w-auto shadow-[0_15px_50px_rgba(37,211,102,0.4)] transition-all hover:scale-105 active:scale-95 whitespace-normal text-center flex items-center justify-center border-b-4 border-black/20" asChild>
              <a href="#">
                <MessageCircle className="mr-3 h-8 w-8 md:h-10 md:w-10 shrink-0" /> 🟢 SOLICITAR ORÇAMENTO NO WHATSAPP
              </a>
            </Button>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-12 text-white">
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20">
                <CheckCircle className="h-5 w-5 md:h-7 md:w-7 text-gold" />
                <span className="font-black uppercase text-[10px] md:text-lg tracking-tight">Medição Grátis no Local</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20">
                <CheckCircle className="h-5 w-5 md:h-7 md:w-7 text-gold" />
                <span className="font-black uppercase text-[10px] md:text-lg tracking-tight">Instalação Rápida</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
