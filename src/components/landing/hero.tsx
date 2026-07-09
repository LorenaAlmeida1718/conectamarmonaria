import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MessageCircle, CheckCircle, Ruler } from 'lucide-react';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-marble');

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-[90vh] flex items-center">
      <div className="absolute inset-0 z-0">
        {heroImage?.imageUrl && (
          <Image
            src={heroImage.imageUrl}
            alt="Marmoraria de Luxo"
            fill
            className="object-cover brightness-[0.3]"
            priority
          />
        )}
      </div>

      <div className="container mx-auto px-4 relative z-10 text-white">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 border border-accent/30 text-accent text-sm font-bold mb-6">
            <Ruler className="h-4 w-4" /> CORTES E PROJETOS 100% SOB MEDIDA
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8 font-headline">
            O requinte das <span className="text-accent italic">pedras nobres</span> na sua reforma
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl leading-relaxed">
            Especialistas em transformar ambientes com bancadas de cozinha, escadas esculpidas, pias de banheiro e móveis planejados em mármore, granito e quartzo.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white h-16 px-10 text-lg rounded-2xl font-bold shadow-2xl shadow-green-900/20" asChild>
              <a href="https://wa.me/5599999999999">
                <MessageCircle className="mr-2 h-6 w-6" /> Pedir Orçamento Grátis
              </a>
            </Button>
            <Button size="lg" variant="outline" className="h-16 px-10 text-lg rounded-2xl font-bold bg-white/5 border-white/20 text-white hover:bg-white/10" asChild>
              <a href="#servicos">Ver Nossos Serviços</a>
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-90">
            <div className="flex flex-col gap-1">
              <span className="text-3xl font-bold text-accent">100%</span>
              <span className="text-xs uppercase tracking-widest font-semibold">Sob Medida</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-3xl font-bold text-accent">Rápida</span>
              <span className="text-xs uppercase tracking-widest font-semibold">Instalação</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-3xl font-bold text-accent">Elite</span>
              <span className="text-xs uppercase tracking-widest font-semibold">Acabamento</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-3xl font-bold text-accent">24h</span>
              <span className="text-xs uppercase tracking-widest font-semibold">Atendimento</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
