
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
        <main className="flex-grow flex items-center justify-center p-4">
          <div className="text-center">
            <h1 className="text-2xl font-black text-navy mb-4">Projeto não encontrado</h1>
            <Button asChild variant="outline">
              <Link href="/"><ArrowLeft className="mr-2" /> Voltar para o início</Link>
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
      <main className="flex-grow pt-24 md:pt-32 pb-20">
        <div className="container mx-auto px-4">
          <Link href="/#portfolio" className="inline-flex items-center text-primary font-black uppercase text-sm mb-8 hover:underline">
            <ArrowLeft className="mr-2 h-4 w-4" /> Voltar para trabalhos
          </Link>

          <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border-b-8 border-accent">
            <div className="flex flex-col lg:flex-row">
              {/* Image Section */}
              <div className="lg:w-1/2 relative aspect-[4/3] lg:aspect-auto min-h-[400px]">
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
              <div className="lg:w-1/2 p-8 md:p-16 flex flex-col justify-center">
                <h1 className="text-4xl md:text-5xl font-black text-navy uppercase italic mb-8 leading-tight">
                  {(project as any).title || project.description}
                </h1>
                
                <p className="text-lg text-slate-600 font-medium leading-relaxed mb-10">
                  {project.description}
                </p>

                <div className="space-y-4 mb-10">
                   <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                      <span className="font-black uppercase text-navy tracking-tight">Medição no local sem custo</span>
                   </div>
                   <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                      <span className="font-black uppercase text-navy tracking-tight">Acabamento de alto padrão</span>
                   </div>
                   <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                      <span className="font-black uppercase text-navy tracking-tight">Garantia total de instalação</span>
                   </div>
                </div>
                
                <Button size="lg" className="whatsapp-green h-20 text-xl md:text-2xl font-black rounded-2xl shadow-xl transition-all hover:scale-105" asChild>
                  <a href="#">
                    <MessageCircle className="mr-3 h-10 w-10" /> {(project as any).cta || "QUERO UM ORÇAMENTO"}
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
