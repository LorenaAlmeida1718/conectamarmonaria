import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Gallery() {
  const images = [
    PlaceHolderImages.find(img => img.id === 'portfolio-1'),
    PlaceHolderImages.find(img => img.id === 'portfolio-2'),
    PlaceHolderImages.find(img => img.id === 'hero-marble'),
    PlaceHolderImages.find(img => img.id === 'product-bancada'),
  ];

  return (
    <section id="portfolio" className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 font-headline">Nossos Projetos</h2>
          <p className="text-slate-400 text-lg max-w-2xl">
            Veja a qualidade de entrega da CM Conecta em residências e comércios de alto padrão.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 h-[400px] md:h-[600px]">
          {images.map((img, i) => (
            <div key={i} className={`relative rounded-3xl overflow-hidden shadow-2xl ${i % 2 !== 0 ? 'mt-8' : ''} border border-white/10`}>
              {img?.imageUrl && (
                <Image
                  src={img.imageUrl}
                  alt="Projeto Finalizado"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
