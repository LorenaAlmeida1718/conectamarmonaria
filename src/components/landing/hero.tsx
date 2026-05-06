
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight, Download, Monitor, Smartphone, Zap, CreditCard, ShieldCheck, Star } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <section className="relative pt-24 pb-20 overflow-hidden bg-background">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-primary/10 blur-[120px] rounded-full -z-0"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center gap-12 mb-12">
          <div className="max-w-4xl text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs md:text-sm font-semibold mx-auto border border-primary/20 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              O Pack de Planilhas Mais Completo do Brasil
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-headline font-extrabold text-white leading-[1.1] tracking-tight">
              Pare de criar planilhas do zero e <span className="text-primary">organize tudo em minutos</span>
            </h1>
            
            <div className="flex flex-col items-center gap-2">
              <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Acesse modelos prontos e editáveis para finanças, vendas, estoque e muito mais. Otimizado para Excel e Google Sheets.
              </p>
              <div className="flex items-center gap-1 text-accent font-bold text-sm">
                <div className="flex mr-1">
                  {[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 fill-accent" />)}
                </div>
                <span>+2.500 alunos organizados e satisfeitos</span>
              </div>
            </div>
          </div>
          
          <div className="w-full flex justify-center px-2">
            <div className="relative w-full max-w-[700px] group">
              {heroImage?.imageUrl ? (
                <div className="relative aspect-[603/593] w-full">
                  <Image 
                    src={heroImage.imageUrl} 
                    alt="PlanilhaPro Mockup" 
                    fill
                    className="object-contain drop-shadow-[0_20px_60px_rgba(34,197,94,0.15)]"
                    data-ai-hint="business spreadsheet"
                    priority
                    unoptimized={heroImage.imageUrl.includes('imgur')}
                  />
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {/* Action Button and Bullets below content */}
        <div className="flex flex-col items-center gap-10 mt-8">
          <div className="flex flex-col items-center gap-4 w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto text-base md:text-xl min-h-[3.5rem] md:h-20 px-6 md:px-20 bg-primary hover:bg-primary/90 shadow-2xl shadow-primary/30 transition-all hover:scale-105 font-bold uppercase tracking-tight rounded-2xl whitespace-normal text-center py-4" asChild>
              <a href="#precos">
                Quero baixar o pack agora <ArrowRight className="ml-2 h-6 w-6 shrink-0" />
              </a>
            </Button>
            <div className="flex items-center gap-4 text-[10px] md:text-xs text-white/50 font-bold uppercase tracking-wider">
              <span className="flex items-center gap-1"><ShieldCheck className="h-3 w-3" /> Compra Segura</span>
              <span className="flex items-center gap-1"><Zap className="h-3 w-3" /> Acesso Imediato</span>
              <span className="flex items-center gap-1"><ShieldCheck className="h-3 w-3" /> Garantia de 14 dias</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 max-w-4xl w-full">
            {[
              { icon: <Download className="h-5 w-5" />, text: "Abra, edite e use" },
              { icon: <Zap className="h-5 w-5" />, text: "Acesso imediato" },
              { icon: <Monitor className="h-5 w-5" />, text: "Excel e Sheets" },
              { icon: <CreditCard className="h-5 w-5" />, text: "Pagamento único" },
              { icon: <Smartphone className="h-5 w-5" />, text: "Desktop e Mobile" },
              { icon: <ShieldCheck className="h-5 w-5" />, text: "Até 14 dias de garantia" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 bg-white/[0.03] p-3 md:p-4 rounded-2xl border border-white/10 backdrop-blur-sm hover:bg-white/[0.06] transition-colors">
                <div className="text-primary shrink-0">{item.icon}</div>
                <span className="text-sm md:text-base text-white/90 font-semibold">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
