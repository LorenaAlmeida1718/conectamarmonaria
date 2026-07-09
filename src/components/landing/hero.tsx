import { Button } from '@/components/ui/button';
import { MessageCircle, CheckCircle, Star } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative pt-32 pb-16 md:pt-48 md:pb-32 bg-navy overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/20 skew-x-12 transform translate-x-1/4"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-1 bg-accent text-primary rounded-full font-black text-xs md:text-sm mb-6 shadow-xl uppercase tracking-wider">
            <Star className="h-4 w-4 fill-primary" /> QUALIDADE E PREÇO JUSTO
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-black text-white leading-[1] mb-6 drop-shadow-lg">
            Marmoraria e Granitos <br />
            <span className="text-gold italic uppercase">Sob Medida</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-white/90 mb-10 max-w-2xl font-bold leading-tight">
            Pias, escadas, bancadas e mesas personalizadas. O melhor acabamento para sua reforma com medição gratuita no local.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <Button size="lg" className="whatsapp-green h-16 md:h-20 px-10 text-xl md:text-2xl font-black rounded-xl w-full sm:w-auto shadow-[0_10px_40px_rgba(37,211,102,0.4)] transition-transform hover:scale-105" asChild>
              <a href="#">
                <MessageCircle className="mr-3 h-8 w-8" /> PEDIR ORÇAMENTO AGORA
              </a>
            </Button>
            
            <div className="flex flex-col text-white">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-gold" />
                <span className="font-bold">Medição Grátis no Local</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-gold" />
                <span className="font-bold">Entrega e Instalação Rápida</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
