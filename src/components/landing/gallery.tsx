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
    <section id="portfolio" className="py-24 bg-chumbo text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black italic uppercase mb-4">Projetos <span className="text-gold">Entregues</span></h2>
          <p className="text-white/60 font-bold uppercase tracking-widest text-sm">Confira a qualidade de nossa instalação</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <div key={i} className="relative aspect-square overflow-hidden border border-white/10 group">
              {img?.imageUrl && (
                <Image
                  src={img.imageUrl}
                  alt="Trabalho Realizado"
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
                />
              )}
              <div className="absolute inset-0 bg-gold/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <span className="bg-white text-chumbo px-4 py-2 font-black italic uppercase text-xs">Ver Projeto</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}