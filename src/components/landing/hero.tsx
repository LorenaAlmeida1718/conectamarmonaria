import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MessageCircle, CheckCircle2, ArrowRight } from 'lucide-react';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-luxury-dark text-white">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        {heroImage?.imageUrl && (
          <Image
            src={heroImage.imageUrl}
            alt="Marmoraria de Luxo"
            fill
            className="object-cover opacity-40"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-luxury-dark via-luxury-dark/80 to-transparent"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-gold/10 border border-gold/30 rounded-full text-gold font-bold text-sm mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-gold animate-pulse"></span>
            QUALIDADE DE ELITE & PREÇO JUSTO
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold leading-[1.1] mb-8">
            Transforme sua casa com <span className="text-gold italic">Pedras Nobres</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-white/70 mb-10 max-w-2xl leading-relaxed font-light">
            Bancadas, escadas e pias exclusivas em Mármore e Granito. Design sob medida para quem não abre mão do luxo e da durabilidade.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 items-center">
            <Button size="lg" className="whatsapp-green h-16 px-10 text-xl font-bold rounded-full w-full sm:w-auto shadow-2xl shadow-green-500/20 hover:scale-105 transition-all" asChild>
              <a href="#">
                <MessageCircle className="mr-3 h-6 w-6" /> ORÇAMENTO GRÁTIS NO WHATSAPP
              </a>
            </Button>
            
            <div className="flex flex-col gap-2">
               <div className="flex items-center gap-2 text-gold font-semibold uppercase tracking-tighter text-sm">
                 <CheckCircle2 className="h-4 w-4" /> Medição gratuita no local
               </div>
               <div className="flex items-center gap-2 text-gold font-semibold uppercase tracking-tighter text-sm">
                 <CheckCircle2 className="h-4 w-4" /> Instalação rápida e limpa
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}