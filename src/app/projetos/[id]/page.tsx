'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Navbar } from '@/components/landing/navbar';
import { Footer } from '@/components/landing/footer';
import { Button } from '@/components/ui/button';
import { MessageCircle, ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function ProjetoPage() {
  const { id } = useParams();
  
  // Find the project data by slug
  const project = PlaceHolderImages.find(img => (img as any).slug === id);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Navbar />
        <main className="flex-grow flex items-center justify-center p-4 pt-24">
          <div className="text-center">
            <h1 className="text-xl md:text-2xl font-black text-navy mb-4">Projeto não encontrado</h1>
            <Button asChild variant="outline">
              <Link href="/"><ArrowLeft className="mr-2 h-4 w-4" /> Voltar para o início</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-grow pt-20 md:pt-32 pb-12 md:pb-20">
        <div className="container mx-auto px-4">
          <Link href="/#portfolio" className="inline-flex items-center text-primary font-black uppercase text-[10px] md:text-sm mb-6 md:mb-8 hover:underline">
            <ArrowLeft className="mr-2 h-3 w-3 md:h-4 md:w-4" /> Voltar para trabalhos
          </Link>

          <div className="bg-white rounded-[1.5rem] md:rounded-[3rem] overflow-hidden shadow-2xl border-b-4 md:border-b-8 border-accent">
            <div className="flex flex-col lg:flex-row">
              {/* Image Section */}
              <div className="lg:w-1/2 relative aspect-video md:aspect-[4/3] lg:aspect-auto min-h-[250px] md:min-h-[500px]">
                <Image
                  src={project.imageUrl}
                  alt={project.description}
                  fill
                  className="object-cover"
                  priority
                  unoptimized={project.imageUrl.includes('imgur')}
                />
              </div>

              {/* Content Section */}
              <div className="lg:w-1/2 p-6 md:p-16 flex flex-col justify-center">
                <h1 className="text-2xl md:text-5xl font-black text-navy uppercase italic mb-4 md:mb-8 leading-tight">
                  {(project as any).title || project.description}
                </h1>
                
                <p className="text-sm md:text-lg text-slate-600 font-medium leading-relaxed mb-6 md:mb-10">
                  {project.description}
                </p>

                <div className="space-y-3 md:space-y-4 mb-8 md:mb-10">
                   <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 md:h-6 md:w-6 text-accent shrink-0" />
                      <span className="font-black uppercase text-navy text-[10px] md:text-base tracking-tight">Medição no local sem custo</span>
                   </div>
                   <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 md:h-6 md:w-6 text-accent shrink-0" />
                      <span className="font-black uppercase text-navy text-[10px] md:text-base tracking-tight">Acabamento de alto padrão</span>
                   </div>
                   <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 md:h-6 md:w-6 text-accent shrink-0" />
                      <span className="font-black uppercase text-navy text-[10px] md:text-base tracking-tight">Garantia total de instalação</span>
                   </div>
                </div>
                
                <Button size="lg" className="whatsapp-green h-auto min-h-[4rem] md:min-h-[5rem] py-3 md:py-4 text-base md:text-2xl font-black rounded-xl md:rounded-2xl shadow-xl transition-all hover:scale-105 whitespace-normal text-center leading-tight flex items-center justify-center gap-2 md:gap-3" asChild>
                  <a href="#">
                    <MessageCircle className="h-6 w-6 md:h-10 md:w-10 shrink-0" /> SOLICITAR ORÇAMENTO GRÁTIS
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
