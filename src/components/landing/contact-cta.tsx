import { Button } from '@/components/ui/button';
import { MessageCircle, Phone, MapPin } from 'lucide-react';

export function ContactCTA() {
  return (
    <section id="contato" className="py-24 bg-primary text-white relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-black font-headline italic">
                Peça seu Orçamento <span className="text-[#25D366]">Grátis</span>
              </h2>
              <p className="text-lg text-white/70 leading-relaxed">
                Não feche negócio antes de falar com a gente. Cobrimos orçamentos e garantimos a melhor qualidade da região.
              </p>
              
              <div className="space-y-6 pt-4">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-white/10 flex items-center justify-center text-[#25D366]">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-bold">Ligue agora</p>
                    <p className="text-white/60">(00) 00000-0000</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-white/10 flex items-center justify-center text-[#25D366]">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-bold">Endereço</p>
                    <p className="text-white/60">Atendemos toda a região</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 md:p-12 text-primary shadow-2xl">
              <h3 className="text-2xl font-bold mb-4">Mande uma mensagem</h3>
              <p className="text-slate-500 mb-8 text-sm">
                Se tiver as medidas, mande para a gente e receba o valor aproximado na hora.
              </p>
              
              <Button size="lg" className="w-full whatsapp-green h-16 text-lg rounded-xl font-bold transition-all hover:scale-[1.02]" asChild>
                <a href="#">
                  <MessageCircle className="mr-3 h-6 w-6" /> FALAR COM VENDEDOR
                </a>
              </Button>
              
              <p className="text-center text-slate-400 text-xs mt-6">
                Atendimento rápido de segunda a sábado.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
