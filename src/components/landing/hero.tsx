import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MessageCircle, Star, ShieldCheck, ArrowRight } from 'lucide-react';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-marble');

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-40 overflow-hidden flex items-center bg-slate-50">
      <div className="absolute inset-0 z-0">
        {heroImage?.imageUrl && (
          <Image
            src={heroImage.imageUrl}
            alt="Marmoraria de Luxo"
            fill
            className="object-cover brightness-[0.4] scale-105"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/40 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs md:text-sm font-bold mb-8">
            <div className="flex -space-x-1 mr-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="h-3 w-3 fill-accent text-accent" />
              ))}
            </div>
            <span className="uppercase tracking-widest">+2.500 PROJETOS DE ALTO PADRÃO ENTREGUES</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.95] mb-8 text-white font-headline">
            O requinte das <span className="text-gold italic">pedras nobres</span> na sua reforma
          </h1>
          
          <p className="text-lg md:text-2xl text-white/70 mb-12 max-w-2xl leading-relaxed font-medium">
            Pias esculpidas, escadas imponentes e bancadas gourmet sob medida. Transformamos ambientes com o acabamento de elite que seu imóvel merece.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 items-center">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white h-16 md:h-20 px-10 text-lg md:text-xl rounded-2xl font-bold shadow-2xl transition-all hover:scale-105 w-full sm:w-auto" asChild>
              <a href="#">
                <MessageCircle className="mr-3 h-6 w-6" /> ORÇAMENTO VIA WHATSAPP
              </a>
            </Button>
            
            <div className="flex items-center gap-4 text-white/60">
              <div className="flex flex-col">
                <div className="flex items-center gap-2 text-white font-bold">
                  <ShieldCheck className="h-5 w-5 text-accent" />
                  <span>Garantia Vitalícia</span>
                </div>
                <span className="text-xs uppercase tracking-tighter">No polimento e instalação</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}