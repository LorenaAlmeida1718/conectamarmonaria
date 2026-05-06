
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CheckCircle2, ArrowRight, Download, Monitor, Smartphone, Zap, Clock, CreditCard, ShieldCheck } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <section className="relative pt-8 pb-20 overflow-hidden bg-background">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-primary/10 blur-[120px] rounded-full -z-0"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Centered Logo */}
        <div className="flex justify-center mb-16">
          <Link href="/" className="text-2xl md:text-3xl font-headline font-bold text-white flex items-center gap-2 transition-transform hover:scale-105">
            <span className="bg-primary text-white p-1.5 md:p-2 rounded-xl shadow-lg shadow-primary/20">PP</span>
            <span>PlanilhaPro</span>
          </Link>
        </div>

        <div className="flex flex-col items-center gap-12 mb-12">
          <div className="max-w-4xl text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mx-auto border border-primary/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              O Pack de Planilhas Mais Completo do Brasil
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-extrabold text-white leading-tight">
              Pare de criar planilhas do zero e <span className="text-primary">organize tudo em minutos</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Acesse modelos prontos e editáveis para finanças, vendas, estoque, clientes, rotina, estudos e negócio, mesmo que você não seja expert em Excel.
            </p>
          </div>
          
          <div className="w-full flex justify-center">
            <div className="relative w-full max-w-[650px]">
              {/* Image Frame/Border Container matched to 603x593 proportion */}
              <div className="relative z-10 rounded-[2.5rem] border border-white/10 bg-white/5 p-2 md:p-4 shadow-2xl shadow-primary/20 backdrop-blur-sm overflow-hidden group">
                {/* Inner Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-50 group-hover:opacity-80 transition-opacity"></div>
                
                <div className="relative z-10 aspect-[603/593] w-full">
                  {heroImage?.imageUrl ? (
                    <Image 
                      src={heroImage.imageUrl} 
                      alt="PlanilhaPro Mockup" 
                      fill
                      className="object-contain drop-shadow-[0_20px_50px_rgba(34,197,94,0.3)] transition-transform duration-500 hover:scale-[1.02]"
                      data-ai-hint="business spreadsheet"
                      priority
                      unoptimized={heroImage.imageUrl.includes('imgur')}
                    />
                  ) : null}
                </div>
              </div>
              
              {/* Decorative background element behind frame */}
              <div className="absolute -inset-4 bg-primary/20 blur-[60px] rounded-full -z-10 opacity-50"></div>
            </div>
          </div>
        </div>

        {/* Action Button and Bullets below content */}
        <div className="flex flex-col items-center gap-10 mt-8">
          <Button size="lg" className="w-full sm:w-auto text-lg md:text-xl h-16 md:h-20 px-12 md:px-16 bg-primary hover:bg-primary/90 shadow-2xl shadow-primary/30 transition-all hover:scale-105 font-bold uppercase tracking-tight" asChild>
            <a href="#precos">
              Quero baixar o pack agora <ArrowRight className="ml-2 h-6 w-6" />
            </a>
          </Button>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4 max-w-4xl w-full text-sm md:text-base text-white font-semibold">
            <div className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl shadow-sm border border-white/10">
              <Download className="h-5 w-5 text-primary" />
              <span>Abra, edite e use</span>
            </div>
            <div className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl shadow-sm border border-white/10">
              <Zap className="h-5 w-5 text-primary" />
              <span>Acesso imediato após a compra</span>
            </div>
            <div className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl shadow-sm border border-white/10">
              <Monitor className="h-5 w-5 text-primary" />
              <span>Compatível com Excel e Google Sheets</span>
            </div>
            <div className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl shadow-sm border border-white/10">
              <CreditCard className="h-5 w-5 text-primary" />
              <span>Pagamento único, sem mensalidade</span>
            </div>
            <div className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl shadow-sm border border-white/10">
              <Smartphone className="h-5 w-5 text-primary" />
              <span>Abre no Computador e Celular</span>
            </div>
            <div className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl shadow-sm border border-white/10">
              <ShieldCheck className="h-5 w-5 text-primary" />
              <span>Garantia de até 14 dias</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
