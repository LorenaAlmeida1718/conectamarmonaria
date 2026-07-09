import { Button } from '@/components/ui/button';
import { MessageCircle, MapPin, Clock, Phone, ArrowRight, Sparkles } from 'lucide-react';

export function ContactCTA() {
  return (
    <section id="contato" className="py-32 bg-primary relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[150px] -mr-64 -mt-64"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[150px] -ml-64 -mb-64"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <div className="inline-flex items-center gap-2 text-accent font-bold tracking-[0.2em] uppercase text-sm">
                <Sparkles className="h-4 w-4" /> Atendimento Premium
              </div>
              <h2 className="text-5xl md:text-7xl font-black leading-[0.9] text-white font-headline">
                Sua obra merece a <span className="text-gold italic">perfeição.</span>
              </h2>
              <p className="text-xl text-white/60 leading-relaxed max-w-lg">
                Fale com nossos especialistas agora e receba um orçamento técnico detalhado em menos de 24 horas.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-8 pt-4">
                <div className="flex items-center gap-5">
                  <div className="h-14 w-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-accent">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-white font-bold">Showroom</p>
                    <p className="text-white/40 text-sm">Localização Privilegiada</p>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <div className="h-14 w-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-accent">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-white font-bold">Disponibilidade</p>
                    <p className="text-white/40 text-sm">Seg a Sex: 08h - 18h</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[3rem] p-12 text-primary shadow-2xl relative">
              <div className="absolute -top-6 -right-6 bg-accent text-white p-6 rounded-3xl shadow-xl rotate-12 hidden md:block">
                <p className="text-xs font-bold uppercase tracking-widest">Medição Grátis</p>
              </div>
              
              <h3 className="text-3xl font-black mb-4">Inicie seu projeto</h3>
              <p className="text-slate-500 mb-10 text-lg">
                Envie suas medidas ou fotos do ambiente e receba uma consultoria gratuita.
              </p>
              
              <div className="space-y-4">
                <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-white h-20 text-xl rounded-2xl font-bold shadow-xl transition-all hover:scale-[1.02]" asChild>
                  <a href="#">
                    <MessageCircle className="mr-3 h-8 w-8" /> ENVIAR NO WHATSAPP
                  </a>
                </Button>
                
                <p className="text-center text-slate-400 text-sm font-bold pt-4">
                  OU LIGUE AGORA: <span className="text-primary">(00) 00000-0000</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}