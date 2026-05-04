import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <section className="relative pt-8 pb-20 overflow-hidden bg-gradient-to-b from-green-50 to-white">
      <div className="container mx-auto px-4">
        {/* Centered Logo */}
        <div className="flex justify-center mb-16">
          <Link href="/" className="text-2xl md:text-3xl font-headline font-bold text-secondary flex items-center gap-2 transition-transform hover:scale-105">
            <span className="bg-primary text-white p-1.5 md:p-2 rounded-xl shadow-lg shadow-primary/20">PP</span>
            <span>PlanilhaPro</span>
          </Link>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-[1.2] space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              O Pack de Planilhas Mais Completo do Brasil
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-extrabold text-secondary leading-tight">
              Pare de criar planilhas do zero e <span className="text-primary">organize tudo em minutos</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0">
              Acesse modelos prontos e editáveis para finanças, vendas, estoque, clientes, rotina, estudos e negócio, mesmo que você não seja expert em Excel.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all hover:scale-105" asChild>
                <a href="#precos">
                  Quero Garantir Meu Acesso <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><CheckCircle2 className="h-4 w-4 text-primary" /> Acesso Imediato</span>
                <span className="flex items-center gap-1"><CheckCircle2 className="h-4 w-4 text-primary" /> Download 100% Online</span>
              </div>
            </div>
          </div>
          <div className="flex-1 flex justify-center w-full">
            <div className="relative w-full max-w-xl">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-slate-100 bg-white aspect-video">
                {heroImage?.imageUrl ? (
                  <Image 
                    src={heroImage.imageUrl} 
                    alt="PlanilhaPro Mockup" 
                    fill
                    className="object-contain p-2"
                    data-ai-hint="business spreadsheet"
                    priority
                    unoptimized={heroImage.imageUrl.includes('imgur')}
                  />
                ) : null}
              </div>
              {/* Decorative elements made smaller */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
