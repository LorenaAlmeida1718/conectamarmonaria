import { Button } from '@/components/ui/button';
import { MessageCircle, Phone, MapPin, CheckCircle2 } from 'lucide-react';

export function ContactCTA() {
  return (
    <section id="contato" className="py-24 bg-chumbo text-white relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-5xl md:text-7xl font-black font-headline italic uppercase tracking-tighter leading-[0.9]">
                Peça seu Orçamento <span className="text-whatsapp">Grátis</span>
              </h2>
              <p className="text-xl text-white/70 leading-relaxed font-medium">
                Não feche negócio antes de falar com a CM Conecta. Cobrimos orçamentos e garantimos a melhor qualidade e preço justo da região.
              </p>
              
              <div className="grid gap-6 pt-6">
                {[
                  "Pias e Bancadas sob medida",
                  "Escadas com acabamento de elite",
                  "Lavatórios esculpidos",
                  "Medição e orçamento sem custos"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 text-lg font-bold">
                    <CheckCircle2 className="h-7 w-7 text-whatsapp" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-[2.5rem] p-10 md:p-14 text-chumbo shadow-2xl relative">
              <div className="absolute -top-6 -right-6 h-20 w-20 bg-gold rounded-full flex items-center justify-center font-black text-chumbo text-center leading-none -rotate-12 border-4 border-white">
                OFERTA<br/>VIP
              </div>
              
              <h3 className="text-3xl font-black mb-6 italic uppercase tracking-tighter">Mande uma mensagem agora</h3>
              <p className="text-slate-500 mb-10 text-lg font-medium">
                Se tiver as medidas, mande para a gente e receba o valor aproximado na hora pelo WhatsApp.
              </p>
              
              <Button size="lg" className="w-full whatsapp-green h-20 text-xl rounded-2xl font-black transition-all hover:scale-[1.02] shadow-[0_10px_40px_rgba(37,211,102,0.3)] uppercase italic" asChild>
                <a href="#">
                  <MessageCircle className="mr-3 h-8 w-8" /> FALAR COM VENDEDOR
                </a>
              </Button>
              
              <div className="mt-10 pt-10 border-t border-slate-100 space-y-4">
                <div className="flex items-center gap-4">
                   <Phone className="h-6 w-6 text-whatsapp" />
                   <span className="font-black text-xl">(99) 9999-9999</span>
                </div>
                <div className="flex items-center gap-4">
                   <MapPin className="h-6 w-6 text-whatsapp" />
                   <span className="font-bold text-slate-500">Atendemos toda a sua região com agilidade</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}