import { Button } from '@/components/ui/button';
import { MessageCircle, MapPin, Mail, Instagram } from 'lucide-react';

export function ContactCTA() {
  return (
    <section id="contato" className="py-24 bg-primary text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                Vamos tirar o seu <span className="text-accent underline decoration-4 underline-offset-8">projeto do papel?</span>
              </h2>
              <p className="text-xl text-white/70">
                Atendimento personalizado para arquitetos, construtoras e proprietários exigentes. Envie suas medidas e receba um orçamento hoje.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-lg">
                  <div className="h-12 w-12 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <span>Goiânia e Toda Região Metropolitana</span>
                </div>
                <div className="flex items-center gap-4 text-lg">
                  <div className="h-12 w-12 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                    <Mail className="h-6 w-6" />
                  </div>
                  <span>contato@cmconecta.com.br</span>
                </div>
                <div className="flex items-center gap-4 text-lg">
                  <div className="h-12 w-12 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                    <Instagram className="h-6 w-6" />
                  </div>
                  <span>@cmconecta_marmoraria</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[2.5rem] p-8 md:p-12 text-slate-900 shadow-2xl relative">
              <div className="absolute -top-6 -right-6 bg-accent text-white p-4 rounded-2xl rotate-12 shadow-xl font-bold text-sm">
                ORÇAMENTO GRÁTIS
              </div>
              <h3 className="text-2xl font-bold mb-6">Pronto para começar?</h3>
              <p className="text-slate-600 mb-8">
                Clique no botão abaixo e fale direto com um de nossos consultores técnicos no WhatsApp.
              </p>
              <Button size="lg" className="w-full bg-green-600 hover:bg-green-700 text-white h-16 text-xl rounded-2xl font-bold" asChild>
                <a href="https://wa.me/5562999999999">
                  <MessageCircle className="mr-2 h-7 w-7" /> CHAMAR NO WHATSAPP
                </a>
              </Button>
              <p className="text-center mt-6 text-xs text-slate-400 font-medium uppercase tracking-widest">
                Resposta rápida em horário comercial
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}