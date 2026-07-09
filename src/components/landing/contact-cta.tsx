import { Button } from '@/components/ui/button';
import { MessageCircle, MapPin, Clock, Phone, ArrowRight } from 'lucide-react';

export function ContactCTA() {
  return (
    <section id="contato" className="py-32 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <h2 className="text-5xl md:text-7xl font-bold leading-tight text-primary font-headline">
                Pronto para dar o <span className="text-accent italic">próximo passo?</span>
              </h2>
              <p className="text-2xl text-slate-600 leading-relaxed">
                Nossa equipe técnica está pronta para orçar seu projeto e realizar as medições sem compromisso.
              </p>
              
              <div className="space-y-8 pt-4">
                <div className="flex items-center gap-6 text-xl text-slate-700 font-medium">
                  <div className="h-16 w-16 rounded-[1.5rem] bg-slate-50 flex items-center justify-center text-accent">
                    <MapPin className="h-8 w-8" />
                  </div>
                  <div>
                    <p className="text-primary font-bold">Localização</p>
                    <p className="text-slate-500">Atendemos Toda a Região</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 text-xl text-slate-700 font-medium">
                  <div className="h-16 w-16 rounded-[1.5rem] bg-slate-50 flex items-center justify-center text-accent">
                    <Clock className="h-8 w-8" />
                  </div>
                  <div>
                    <p className="text-primary font-bold">Horário</p>
                    <p className="text-slate-500">Seg. a Sex. - 08h às 18h</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary rounded-[3rem] p-12 text-white shadow-3xl relative overflow-hidden flex flex-col items-center text-center">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-[100px] -z-0"></div>
              <h3 className="text-3xl font-bold mb-8 relative z-10">Fale com um Especialista</h3>
              <p className="text-white/70 mb-10 text-lg relative z-10">
                Envie suas medidas ou fotos do ambiente pelo WhatsApp e receba um orçamento personalizado agora mesmo.
              </p>
              <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-white h-20 text-xl rounded-2xl font-bold shadow-2xl relative z-10 transition-all hover:scale-105" asChild>
                <a href="#">
                  <MessageCircle className="mr-2 h-8 w-8" /> CHAMAR NO WHATSAPP
                </a>
              </Button>
              <div className="mt-10 flex items-center gap-2 text-white/50 text-sm font-bold uppercase tracking-widest relative z-10">
                <Phone className="h-4 w-4" /> (00) 00000-0000
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}