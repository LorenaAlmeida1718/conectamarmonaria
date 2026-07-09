
import { Button } from '@/components/ui/button';
import { MessageCircle, CheckCircle2, Phone } from 'lucide-react';

export function ContactCTA() {
  return (
    <section id="contato" className="py-20 bg-slate-100">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto bg-navy rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row border-b-8 border-accent">
          <div className="lg:w-1/2 p-8 md:p-16 text-white flex flex-col justify-center">
            <h2 className="text-3xl md:text-6xl font-black mb-8 leading-none italic uppercase">
              Vamos começar <br />
              <span className="text-gold">Sua Reforma?</span>
            </h2>
            <p className="text-lg md:text-xl text-white/80 mb-10 font-bold leading-tight">
              Mande uma mensagem agora com as medidas ou fotos. Respondemos rápido com o melhor orçamento da região.
            </p>
            
            <div className="space-y-6">
              {[
                "Medição 100% gratuita no local",
                "Garantia total de acabamento",
                "Preço justo direto da fábrica"
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="h-7 w-7 md:h-8 md:w-8 rounded-full bg-accent flex items-center justify-center shrink-0">
                    <CheckCircle2 className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                  </div>
                  <span className="text-base md:text-lg font-black uppercase tracking-tight">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 p-6 md:p-16 bg-white flex flex-col items-center justify-center text-center">
            <div className="bg-slate-50 w-full p-6 md:p-8 rounded-[2rem] border-2 border-dashed border-slate-200">
              <h3 className="text-2xl md:text-3xl font-black mb-6 text-navy uppercase italic">WhatsApp de Atendimento</h3>
              <p className="text-slate-500 font-bold mb-10 text-base md:text-lg">
                Fale direto com nossa equipe e tire suas dúvidas agora mesmo.
              </p>
              
              <Button size="lg" className="whatsapp-green h-auto min-h-[4rem] md:min-h-[5rem] py-4 w-full text-xl md:text-2xl font-black rounded-2xl shadow-xl transition-all hover:scale-105 whitespace-normal flex items-center justify-center" asChild>
                <a href="#">
                  <MessageCircle className="mr-3 h-8 w-8 md:h-10 md:w-10 shrink-0" /> SOLICITAR ORÇAMENTO GRÁTIS
                </a>
              </Button>
              
              <div className="mt-10 pt-10 border-t-2 border-slate-200 w-full">
                 <span className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] block mb-2">Central de Atendimento</span>
                 <div className="flex flex-col sm:flex-row items-center justify-center gap-2 md:gap-3 text-2xl md:text-3xl font-black text-primary">
                    <Phone className="h-6 w-6 md:h-8 md:w-8 text-accent fill-accent shrink-0" />
                    <span>(99) 9999-9999</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
