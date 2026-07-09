
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Gallery() {
  const images = [
    PlaceHolderImages.find(img => img.id === 'portfolio-1'),
    PlaceHolderImages.find(img => img.id === 'portfolio-2'),
    PlaceHolderImages.find(img => img.id === 'portfolio-3'),
    PlaceHolderImages.find(img => img.id === 'portfolio-4'),
  ];

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-5xl font-black text-primary mb-4 uppercase italic">Alguns Projetos</h2>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">Qualidade comprovada em cada detalhe instalado</p>
          </div>
          <div className="bg-primary text-white px-8 py-4 rounded-2xl font-black italic shadow-lg">
            ORÇAMENTO GRÁTIS
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <div key={i} className="relative aspect-square overflow-hidden rounded-[2rem] border-4 border-slate-100 group shadow-lg">
              {img?.imageUrl && (
                <Image
                  src={img.imageUrl}
                  alt={img.description}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  data-ai-hint={img.imageHint}
                  unoptimized={img.imageUrl.includes('imgur')}
                />
              )}
              <Link 
                href={`/projetos/${(img as any)?.slug}`}
                className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center cursor-pointer"
              >
                 <span className="text-white font-black uppercase text-xs mb-4">{(img as any)?.title || "Ver Detalhes"}</span>
                 <span className="bg-white text-primary px-4 py-2 font-black rounded-xl text-xs uppercase">Ver Projeto</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
