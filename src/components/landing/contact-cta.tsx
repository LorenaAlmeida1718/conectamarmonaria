import { Button } from '@/components/ui/button';
import { MessageCircle, Phone, Clock, MapPin } from 'lucide-react';

export function ContactCTA() {
  return (
    <section id="contato" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto bg-chumbo text-white shadow-[20px_20px_0px_#d4af37] overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="p-12 md:p-16 flex flex-col justify-center">
              <h2 className="text-5xl md:text-7xl font-black italic uppercase leading-[0.85] mb-8">
                Peça seu <br/> <span className="text-gold text-stroke">Orçamento</span> <br/> <span className="text-whatsapp">Grátis</span>
              </h2>
              <p className="text-xl font-bold italic mb-10 text-white/80">
                Mande as medidas ou fotos do local e receba um orçamento aproximado hoje mesmo.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                   <div className="h-12 w-12 bg-white/10 flex items-center justify-center rounded-full text-gold">
                     <Clock className="h-6 w-6" />
                   </div>
                   <span className="font-black italic uppercase tracking-tighter">Atendimento Rápido via WhatsApp</span>
                </div>
                <div className="flex items-center gap-4">
                   <div className="h-12 w-12 bg-white/10 flex items-center justify-center rounded-full text-gold">
                     <MapPin className="h-6 w-6" />
                   </div>
                   <span className="font-black italic uppercase tracking-tighter">Atendemos Toda a Região</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-12 md:p-16 text-chumbo flex flex-col items-center justify-center text-center">
              <h3 className="text-3xl font-black italic uppercase mb-4 tracking-tighter">Mande uma mensagem agora</h3>
              <p className="text-slate-500 font-bold mb-10 max-w-sm">
                Nossa equipe está online para tirar suas dúvidas e agendar sua medição.
              </p>
              
              <Button size="lg" className="whatsapp-green h-24 w-full text-2xl md:text-3xl font-black rounded-none transition-transform hover:scale-[1.02] uppercase italic" asChild>
                <a href="#">
                  <MessageCircle className="mr-4 h-10 w-10" /> CHAMAR NO WHATS
                </a>
              </Button>
              
              <div className="mt-8 flex items-center gap-3">
                 <Phone className="h-6 w-6 text-gold" />
                 <span className="text-2xl font-black italic">(99) 9999-9999</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}