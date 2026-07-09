import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MessageCircle, CheckCircle } from 'lucide-react';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-marble');

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        {heroImage?.imageUrl && (
          <Image
            src={heroImage.imageUrl}
            alt="Ambiente de Luxo"
            fill
            className="object-cover brightness-[0.4]"
            priority
          />
        )}
      </div>

      <div className="container mx-auto px-4 relative z-10 text-white">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 border border-accent/30 text-accent text-sm font-bold mb-6">
            <CheckCircle className="h-4 w-4" /> TRADIÇÃO E QUALIDADE EM CADA DETALHE
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8">
            Transforme seu lar com <span className="text-accent">pedras nobres</span> sob medida
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-10 max-w-xl">
            Bancadas, escadas, ilhas e revestimentos com acabamento impecável. O luxo que sua obra merece com a pontualidade que você exige.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white h-16 px-10 text-lg rounded-xl font-bold shadow-xl shadow-accent/20" asChild>
              <a href="https://wa.me/5562999999999">
                <MessageCircle className="mr-2 h-6 w-6" /> Falar com Especialista
              </a>
            </Button>
            <Button size="lg" variant="outline" className="h-16 px-10 text-lg rounded-xl font-bold bg-white/5 border-white/20 text-white hover:bg-white/10" asChild>
              <a href="#produtos">Ver Nosso Catálogo</a>
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap gap-8 opacity-70">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold">15+</span>
              <span className="text-xs uppercase tracking-widest font-semibold leading-tight">Anos de<br/>Experiência</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold">1000+</span>
              <span className="text-xs uppercase tracking-widest font-semibold leading-tight">Projetos<br/>Entregues</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}