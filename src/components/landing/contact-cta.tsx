import { Button } from '@/components/ui/button';
import { MessageCircle, CheckCircle2, Phone, Mail } from 'lucide-react';

export function ContactCTA() {
  return (
    <section id="contato" className="py-12 md:py-20 bg-slate-100">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto bg-navy rounded-[1.5rem] md:rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row border-b-4 md:border-b-8 border-accent">
          <div className="lg:w-1/2 p-6 md:p-16 text-white flex flex-col justify-center">
            <h2 className="text-2xl md:text-6xl font-black mb-6 md:mb-8 leading-tight italic uppercase text-center lg:text-left">
              Vamos agendar a sua <br />
              <span className="text-gold">medição gratuita?</span>
            </h2>
            <p className="text-base md:text-xl text-white/80 mb-8 md:mb-10 font-bold leading-tight text-center lg:text-left">
              Chame no WhatsApp para tirar suas dúvidas, agendar a nossa visita ou enviar as suas medidas e projetos. Fazemos o seu orçamento sem compromisso.
            </p>
            
            <div className="space-y-4 md:space-y-6 mb-8 lg:mb-0">
              {[
                "Medição 100% gratuita no local",
                "Garantia total de acabamento",
                "Preço justo direto da fábrica"
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-3 md:gap-4">
                  <div className="h-6 w-6 md:h-8 md:w-8 rounded-full bg-accent flex items-center justify-center shrink-0">
                    <CheckCircle2 className="h-3.5 w-3.5 md:h-5 md:w-5 text-primary" />
                  </div>
                  <span className="text-xs md:text-lg font-black uppercase tracking-tight">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 p-4 md:p-16 bg-white flex flex-col items-center justify-center text-center">
            <div className="bg-slate-50 w-full p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border-2 border-dashed border-slate-200">
              <h3 className="text-xl md:text-3xl font-black mb-4 md:mb-6 text-navy uppercase italic">Atendimento Direto</h3>
              <p className="text-slate-500 font-bold mb-6 md:mb-10 text-sm md:text-lg">
                Fale direto com nossa equipe e tire suas dúvidas agora mesmo.
              </p>
              
              <Button size="lg" className="whatsapp-green h-auto min-h-[3.5rem] md:min-h-[5rem] py-3 md:py-4 w-full text-base md:text-2xl font-black rounded-xl md:rounded-2xl shadow-xl transition-all hover:scale-105 whitespace-normal flex items-center justify-center" asChild>
                <a href="#">
                  <MessageCircle className="mr-2 md:mr-3 h-6 w-6 md:h-10 md:w-10 shrink-0" /> ATENDIMENTO VIA WHATSAPP
                </a>
              </Button>
              
              <div className="mt-6 md:mt-10 pt-6 md:pt-10 border-t-2 border-slate-200 w-full space-y-6">
                 <div>
                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block mb-2">Central de Atendimento</span>
                   <div className="flex items-center justify-center gap-2 md:gap-3 text-lg md:text-3xl font-black text-primary">
                      <Phone className="h-5 w-5 md:h-8 md:w-8 text-accent fill-accent shrink-0" />
                      <span>(99) 9999-9999</span>
                   </div>
                 </div>
                 <div className="pt-4 border-t border-slate-200">
                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block mb-2">E-mail para envio de projetos</span>
                   <div className="flex items-center justify-center gap-2 md:gap-3 text-xs md:text-base font-black text-primary break-all">
                      <Mail className="h-4 w-4 md:h-6 md:w-6 text-accent shrink-0" />
                      <span>contato@cmconectamarmorarias.com.br</span>
                   </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
