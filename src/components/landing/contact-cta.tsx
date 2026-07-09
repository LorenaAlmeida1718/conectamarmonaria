import { Button } from '@/components/ui/button';
import { MessageCircle, MapPin, Mail, Clock, Phone } from 'lucide-react';

export function ContactCTA() {
  return (
    <section id="contato" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center bg-white rounded-[3rem] p-8 md:p-16 shadow-2xl border border-slate-100">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight text-primary font-headline">
                Vamos transformar o seu <span className="text-accent italic">projeto em realidade?</span>
              </h2>
              <p className="text-xl text-slate-600">
                Fale agora com nosso time técnico. Enviamos orçamentos rápidos e agendamos medições sem compromisso.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4 text-lg text-slate-700">
                  <div className="h-12 w-12 rounded-2xl bg-slate-100 flex items-center justify-center text-primary">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <span>Atendemos Toda Região e Cidades Vizinhas</span>
                </div>
                <div className="flex items-center gap-4 text-lg text-slate-700">
                  <div className="h-12 w-12 rounded-2xl bg-slate-100 flex items-center justify-center text-primary">
                    <Clock className="h-6 w-6" />
                  </div>
                  <span>Segunda a Sábado - 08h às 18h</span>
                </div>
                <div className="flex items-center gap-4 text-lg text-slate-700">
                  <div className="h-12 w-12 rounded-2xl bg-slate-100 flex items-center justify-center text-primary">
                    <Phone className="h-6 w-6" />
                  </div>
                  <span>(99) 9999-9999</span>
                </div>
              </div>
            </div>

            <div className="bg-primary rounded-[2.5rem] p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl"></div>
              <h3 className="text-2xl font-bold mb-6 relative z-10">Orçamento Rápido via WhatsApp</h3>
              <p className="text-white/70 mb-8 relative z-10">
                Envie fotos do seu ambiente ou as medidas aproximadas para receber um orçamento detalhado hoje mesmo.
              </p>
              <Button size="lg" className="w-full bg-green-600 hover:bg-green-700 text-white h-20 text-xl rounded-2xl font-bold shadow-xl shadow-green-900/40 relative z-10" asChild>
                <a href="https://wa.me/5599999999999">
                  <MessageCircle className="mr-2 h-8 w-8" /> CHAMAR NO WHATSAPP
                </a>
              </Button>
              <p className="text-center mt-6 text-xs text-white/40 font-medium uppercase tracking-widest relative z-10">
                Resposta imediata em horário comercial
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
