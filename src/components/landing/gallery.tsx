import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Gallery() {
  const images = [
    PlaceHolderImages.find(img => img.id === 'portfolio-1'),
    PlaceHolderImages.find(img => img.id === 'portfolio-2'),
    PlaceHolderImages.find(img => img.id === 'portfolio-3'),
    PlaceHolderImages.find(img => img.id === 'portfolio-4'),
  ];

  return (
    <section id="portfolio" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold text-navy mb-4">Alguns Trabalhos Realizados</h2>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">Qualidade comprovada em cada detalhe</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <div key={i} className="relative aspect-square overflow-hidden rounded-xl border border-slate-200 group">
              {img?.imageUrl && (
                <Image
                  src={img.imageUrl}
                  alt="Trabalho Realizado"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  data-ai-hint={img.imageHint}
                />
              )}
              <div className="absolute inset-0 bg-navy/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <span className="bg-white text-navy px-4 py-2 font-bold rounded-lg text-xs">Ver Projeto</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
