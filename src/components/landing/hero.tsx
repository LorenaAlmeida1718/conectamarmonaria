import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MessageCircle, Star, ShieldCheck } from 'lucide-react';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-marble');

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-40 overflow-hidden min-h-[95vh] flex items-center">
      <div className="absolute inset-0 z-0">
        {heroImage?.imageUrl && (
          <Image
            src={heroImage.imageUrl}
            alt="Marmoraria de Luxo"
            fill
            className="object-cover brightness-[0.25]"
            priority
          />
        )}
      </div>

      <div className="container mx-auto px-4 relative z-10 text-white">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/30 text-accent text-xs md:text-sm font-bold mb-8 animate-fade-in">
            <Star className="h-4 w-4 fill-accent" /> REFERÊNCIA EM ACABAMENTOS DE ALTO PADRÃO
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold leading-[1.1] mb-8 font-headline">
            Valorize seu imóvel com a <span className="text-accent italic">nobreza</span> das pedras naturais
          </h1>
          
          <p className="text-lg md:text-2xl text-white/80 mb-12 max-w-2xl leading-relaxed">
            Transformamos seu sonho em realidade com pias, escadas e mesas personalizadas. Design exclusivo e instalação impecável para quem não abre mão do melhor.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white h-16 md:h-20 px-10 text-lg md:text-xl rounded-2xl font-bold shadow-2xl shadow-accent/20 transition-all hover:scale-105" asChild>
              <a href="#">
                <MessageCircle className="mr-2 h-6 w-6" /> Solicitar Orçamento Grátis
              </a>
            </Button>
            
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-2 text-white/90 font-medium mb-1">
                <ShieldCheck className="h-5 w-5 text-accent" />
                <span>Garantia de Qualidade</span>
              </div>
              <p className="text-white/50 text-xs uppercase tracking-widest">Cortes a laser e polimento fino</p>
            </div>
          </div>

          <div className="mt-20 flex flex-wrap gap-12 border-t border-white/10 pt-10">
            <div>
              <p className="text-4xl font-bold text-accent">15 anos</p>
              <p className="text-sm text-white/60 uppercase tracking-tighter">De Tradição</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-accent">+2.5k</p>
              <p className="text-sm text-white/60 uppercase tracking-tighter">Projetos Entregues</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-accent">100%</p>
              <p className="text-sm text-white/60 uppercase tracking-tighter">Sob Medida</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}