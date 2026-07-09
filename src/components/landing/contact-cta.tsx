import { Button } from '@/components/ui/button';
import { MessageCircle, Phone, MapPin, CheckCircle2 } from 'lucide-react';

export function ContactCTA() {
  return (
    <section id="contato" className="py-24 bg-chumbo text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-gold rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-whatsapp-green rounded-full blur-[150px]"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-6xl md:text-8xl font-black font-headline italic uppercase tracking-tighter leading-[0.85]">
                Peça seu <br/> Orçamento <br/> <span className="text-whatsapp">Grátis</span>
              </h2>
              <p className="text-2xl text-white font-bold leading-relaxed italic opacity-90">
                Não feche negócio antes de falar com a CM Conecta. Qualidade de elite e preço que cabe no seu bolso.
              </p>
              
              <div className="grid gap-6 pt-6">
                {[
                  "Pias e Bancadas sob medida",
                  "Escadas com acabamento Premium",
                  "Lavatórios esculpidos",
                  "Medição e orçamento sem custos"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 text-xl font-black italic uppercase tracking-tight">
                    <CheckCircle2 className="h-8 w-8 text-whatsapp" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-[3rem] p-10 md:p-16 text-chumbo shadow-[0_40px_100px_rgba(0,0,0,0.5)] relative border-t-8 border-gold">
              <div className="absolute -top-10 -right-10 h-24 w-24 bg-gold rounded-full flex items-center justify-center font-black text-chumbo text-center leading-none -rotate-12 border-8 border-white shadow-2xl">
                OFERTA<br/>VIP
              </div>
              
              <h3 className="text-4xl font-black mb-8 italic uppercase tracking-tighter">Mande uma mensagem agora</h3>
              <p className="text-slate-600 mb-12 text-xl font-bold">
                Se tiver as medidas, envie agora e receba o valor aproximado na hora pelo WhatsApp.
              </p>
              
              <Button size="lg" className="w-full whatsapp-green h-24 text-2xl rounded-3xl font-black transition-all hover:scale-[1.02] shadow-[0_20px_60px_rgba(37,211,102,0.4)] uppercase italic" asChild>
                <a href="#">
                  <MessageCircle className="mr-4 h-10 w-10" /> FALAR COM VENDEDOR
                </a>
              </Button>
              
              <div className="mt-12 pt-12 border-t-2 border-slate-100 space-y-6">
                <div className="flex items-center gap-5">
                   <div className="bg-whatsapp-green/10 p-4 rounded-2xl">
                    <Phone className="h-8 w-8 text-whatsapp" />
                   </div>
                   <span className="font-black text-3xl italic">(99) 9999-9999</span>
                </div>
                <div className="flex items-center gap-5">
                   <div className="bg-chumbo/5 p-4 rounded-2xl">
                    <MapPin className="h-8 w-8 text-chumbo" />
                   </div>
                   <span className="font-black text-lg text-slate-500 uppercase italic">Atendemos toda a sua região</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}