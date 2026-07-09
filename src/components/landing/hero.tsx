import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MessageCircle, CheckCircle, ArrowRight } from 'lucide-react';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-40 overflow-hidden flex items-center bg-chumbo text-white">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        {heroImage?.imageUrl && (
          <Image
            src={heroImage.imageUrl}
            alt="Marmoraria"
            fill
            className="object-cover"
            priority
          />
        )}
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold text-chumbo font-black text-xs md:text-sm mb-6 italic skew-x-[-12deg]">
            <span className="skew-x-[12deg]">QUALIDADE DE ELITE & PREÇO JUSTO</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black leading-[0.8] mb-8 italic uppercase tracking-tighter">
            Pedras <br/>
            <span className="text-gold">Sob Medida</span>
          </h1>
          
          <p className="text-xl md:text-3xl text-white/80 mb-12 max-w-2xl leading-tight font-bold italic border-l-4 border-gold pl-6">
            Transformamos sua reforma com Pias, Escadas e Bancadas em Mármore e Granito com acabamento Premium.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6">
            <Button size="lg" className="whatsapp-green h-20 px-10 text-xl md:text-2xl rounded-none font-black shadow-[10px_10px_0px_rgba(0,0,0,0.3)] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none w-full sm:w-auto uppercase italic" asChild>
              <a href="#">
                <MessageCircle className="mr-3 h-8 w-8" /> ORÇAMENTO NO WHATSAPP
              </a>
            </Button>
            
            <div className="flex flex-col justify-center gap-2 text-gold">
               <div className="flex items-center gap-2 font-black italic uppercase tracking-tighter">
                 <CheckCircle className="h-5 w-5" /> Medição sem Custo
               </div>
               <div className="flex items-center gap-2 font-black italic uppercase tracking-tighter">
                 <CheckCircle className="h-5 w-5" /> Entrega Rápida
               </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Section Divider */}
      <div className="absolute bottom-0 right-0 w-full h-24 bg-gradient-to-t from-background to-transparent z-10"></div>
    </section>
  );
}