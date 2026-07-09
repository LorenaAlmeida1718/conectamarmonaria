import { Button } from '@/components/ui/button';
import { MessageCircle, CheckCircle2 } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative pt-32 pb-16 md:pt-48 md:pb-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-navy/10 text-navy rounded-full font-bold text-xs mb-6">
            <CheckCircle2 className="h-4 w-4" /> QUALIDADE E PREÇO JUSTO
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6">
            Mármores e Granitos <br />
            <span className="text-primary text-navy">Direto da Fábrica</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto font-medium">
            Pias, escadas, bancadas e projetos sob medida com o melhor acabamento da região. Solicite seu orçamento gratuito agora.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="whatsapp-green h-14 md:h-16 px-8 text-lg md:text-xl font-bold rounded-xl w-full sm:w-auto shadow-lg shadow-green-500/20" asChild>
              <a href="#">
                <MessageCircle className="mr-3 h-6 w-6" /> ORÇAMENTO NO WHATSAPP
              </a>
            </Button>
            <div className="text-left hidden sm:block">
              <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Medição Grátis</p>
              <p className="text-lg font-bold text-navy">(99) 9999-9999</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative background element */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
}
