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

        <div className="flex flex-col lg:flex-row items-center gap-12 mb-12">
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
          </div>
          <div className="flex-1 flex justify-center w-full">
            <div className="relative w-full max-w-[804px]">
              <div className="relative z-10 rounded-xl overflow-hidden shadow-xl border-4 border-white bg-white aspect-[804/600]">
                {heroImage?.imageUrl ? (
                  <Image 
                    src={heroImage.imageUrl} 
                    alt="PlanilhaPro Mockup" 
                    fill
                    className="object-contain p-1"
                    data-ai-hint="business spreadsheet"
                    priority
                    unoptimized={heroImage.imageUrl.includes('imgur')}
                  />
                ) : null}
              </div>
              {/* Subtle decorative elements */}
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-primary/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-accent/10 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>

        {/* Action Button below content */}
        <div className="flex flex-col items-center gap-6 mt-8">
          <Button size="lg" className="w-full sm:w-auto text-lg h-16 px-12 bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20 transition-all hover:scale-105 font-bold" asChild>
            <a href="#precos">
              Quero Garantir Meu Acesso <ArrowRight className="ml-2 h-6 w-6" />
            </a>
          </Button>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground font-medium">
            <span className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-primary" /> Acesso Imediato</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-primary" /> Download 100% Online</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-primary" /> 7 Dias de Garantia</span>
          </div>
        </div>
      </div>
    </section>
  );
}
