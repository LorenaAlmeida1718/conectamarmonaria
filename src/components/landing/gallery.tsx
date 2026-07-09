import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Gallery() {
  const images = [
    PlaceHolderImages.find(img => img.id === 'portfolio-1'),
    PlaceHolderImages.find(img => img.id === 'portfolio-2'),
    PlaceHolderImages.find(img => img.id === 'hero-marble'),
    PlaceHolderImages.find(img => img.id === 'product-granite'),
  ];

  return (
    <section id="portfolio" className="py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="max-w-xl text-center md:text-left">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Trabalhos Realizados</h2>
            <p className="text-slate-600 text-lg">
              Inspire-se com alguns dos nossos projetos entregues. Cada pedra conta uma história de design e sofisticação.
            </p>
          </div>
          <div className="bg-accent text-white px-8 py-4 rounded-2xl font-bold hidden md:block">
            Siga-nos no Instagram
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 h-[400px] md:h-[600px]">
          {images.map((img, i) => (
            <div key={i} className={`relative rounded-3xl overflow-hidden shadow-2xl ${i % 2 !== 0 ? 'mt-8' : ''}`}>
              {img?.imageUrl && (
                <Image
                  src={img.imageUrl}
                  alt="Portfólio"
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