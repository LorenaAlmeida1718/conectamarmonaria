import { Button } from '@/components/ui/button';
import { MessageCircle, ShieldCheck, Clock, MapPin } from 'lucide-react';

export function ContactCTA() {
  return (
    <section id="contato" className="py-24 bg-luxury-dark overflow-hidden relative">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto bg-white rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-12 md:p-20 bg-luxury-dark text-white flex flex-col justify-center">
            <h2 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-8">
              Pronto para iniciar sua <span className="text-gold italic">reforma?</span>
            </h2>
            <p className="text-xl text-white/60 mb-12 leading-relaxed">
              Mande as medidas ou fotos do local agora e receba um valor aproximado em minutos. 
            </p>
            
            <div className="space-y-8">
              {[
                { icon: <ShieldCheck />, text: "Garantia de acabamento Premium" },
                { icon: <Clock />, text: "Medição sem custo na sua obra" },
                { icon: <MapPin />, text: "Atendemos toda a região" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-5">
                  <div className="h-12 w-12 rounded-full bg-gold/10 flex items-center justify-center text-gold border border-gold/20">
                    {item.icon}
                  </div>
                  <span className="text-lg font-semibold tracking-tight">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 p-12 md:p-20 flex flex-col items-center justify-center text-center">
            <h3 className="text-3xl font-bold mb-6 text-luxury-dark">Solicite seu Orçamento Grátis</h3>
            <p className="text-slate-500 font-medium mb-12 max-w-sm">
              Nossa equipe está de prontidão para tirar suas dúvidas e agendar sua medição.
            </p>
            
            <Button size="lg" className="whatsapp-green h-20 w-full text-2xl font-bold rounded-full shadow-xl shadow-green-500/30 transition-all hover:scale-105" asChild>
              <a href="#">
                <MessageCircle className="mr-4 h-8 w-8" /> CHAMAR NO WHATSAPP
              </a>
            </Button>
            
            <div className="mt-10 pt-10 border-t border-slate-100 w-full">
               <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-2">Se preferir ligue para:</p>
               <span className="text-3xl font-display font-bold text-luxury-dark italic">(99) 9999-9999</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-gold/10 blur-[120px] rounded-full"></div>
    </section>
  );
}