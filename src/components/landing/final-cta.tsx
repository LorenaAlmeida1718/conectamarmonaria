import { Button } from '@/components/ui/button';
import { ArrowRight, ShieldCheck, Zap } from 'lucide-react';

export function FinalCTA() {
  return (
    <section className="py-24 bg-primary text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/20 text-white font-bold mb-4">
            <Zap className="h-4 w-4 fill-white" /> OFERTA POR TEMPO LIMITADO
          </div>
          <h2 className="text-4xl md:text-5xl font-headline font-bold leading-tight">
            Pronto para levar sua gestão ao próximo nível?
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Não perca mais tempo com planilhas amadoras. Garanta agora o pack mais completo do Brasil com desconto exclusivo.
          </p>
          
          <div className="flex flex-col items-center gap-6 pt-8">
            <Button size="lg" className="h-16 px-12 text-xl bg-white text-primary hover:bg-slate-100 shadow-2xl transition-all hover:scale-105 font-bold" asChild>
              <a href="#precos">
                QUERO BAIXAR O PACK AGORA <ArrowRight className="ml-2 h-6 w-6" />
              </a>
            </Button>
            
            <div className="flex flex-wrap justify-center gap-8 text-sm font-medium opacity-90">
              <span className="flex items-center gap-2"><ShieldCheck className="h-5 w-5" /> Compra 100% Segura</span>
              <span className="flex items-center gap-2"><ShieldCheck className="h-5 w-5" /> Acesso Imediato</span>
              <span className="flex items-center gap-2"><ShieldCheck className="h-5 w-5" /> 14 Dias de Garantia</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
