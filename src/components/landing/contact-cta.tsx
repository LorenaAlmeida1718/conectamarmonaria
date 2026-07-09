import { Button } from '@/components/ui/button';
import { MessageCircle, CheckCircle2, Phone } from 'lucide-react';

export function ContactCTA() {
  return (
    <section id="contato" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto bg-navy rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
          <div className="md:w-1/2 p-8 md:p-12 text-white flex flex-col justify-center">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
              Solicite seu orçamento gratuito hoje!
            </h2>
            <p className="text-lg text-white/80 mb-8 font-medium">
              Mande uma mensagem com as medidas ou fotos do local. Atendemos rapidamente e tiramos todas as suas dúvidas.
            </p>
            
            <div className="space-y-4">
              {[
                { icon: <CheckCircle2 className="h-5 w-5" />, text: "Medição sem custo no local" },
                { icon: <CheckCircle2 className="h-5 w-5" />, text: "Garantia de qualidade e entrega" },
                { icon: <CheckCircle2 className="h-5 w-5" />, text: "Preço justo direto da marmoraria" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="text-white/60">{item.icon}</div>
                  <span className="font-bold">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="md:w-1/2 p-8 md:p-12 bg-slate-50 flex flex-col items-center justify-center text-center">
            <h3 className="text-2xl font-bold mb-6 text-navy">WhatsApp para Orçamentos</h3>
            <p className="text-slate-500 font-bold mb-10 max-w-xs">
              Clique no botão abaixo e fale direto com nossa equipe.
            </p>
            
            <Button size="lg" className="whatsapp-green h-16 w-full text-xl font-bold rounded-xl shadow-lg transition-transform hover:scale-105" asChild>
              <a href="#">
                <MessageCircle className="mr-3 h-7 w-7" /> CHAMAR NO WHATSAPP
              </a>
            </Button>
            
            <div className="mt-8 pt-8 border-t border-slate-200 w-full">
               <span className="text-sm font-bold text-slate-400 uppercase tracking-widest block mb-1">Se preferir ligue:</span>
               <span className="text-2xl font-extrabold text-navy">(99) 9999-9999</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
