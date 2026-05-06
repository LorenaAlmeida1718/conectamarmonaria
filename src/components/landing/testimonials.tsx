
'use client';

import * as React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Autoplay from 'embla-carousel-autoplay';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

export function Testimonials() {
  // Inicialização estável do plugin de autoplay
  const autoplayPlugin = React.useMemo(
    () => Autoplay({ 
      delay: 3000, 
      stopOnInteraction: false, 
      stopOnMouseEnter: true 
    }),
    []
  );

  const testimonialImages = [
    PlaceHolderImages.find(img => img.id === 'testimonial-img-1'),
    PlaceHolderImages.find(img => img.id === 'testimonial-img-2'),
    PlaceHolderImages.find(img => img.id === 'testimonial-img-3'),
    PlaceHolderImages.find(img => img.id === 'testimonial-img-4'),
    PlaceHolderImages.find(img => img.id === 'testimonial-img-5'),
    PlaceHolderImages.find(img => img.id === 'testimonial-img-6'),
    PlaceHolderImages.find(img => img.id === 'testimonial-img-7'),
  ].filter(Boolean);

  return (
    <section id="depoimentos" className="py-24 bg-background overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-white mb-4">
            Quem usa, aprova e recomenda
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Mais de 2.500 pessoas já transformaram sua gestão com o PlanilhaPro Pack.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative px-4 md:px-12">
          <Carousel
            plugins={[autoplayPlugin]}
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {testimonialImages.map((img, index) => (
                <CarouselItem key={index} className="pl-4 basis-[85%] sm:basis-1/2 lg:basis-1/3">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl shadow-md border border-white/10 bg-white/5">
                    {img?.imageUrl && (
                      <Image
                        src={img.imageUrl}
                        alt={`Depoimento ${index + 1}`}
                        fill
                        className="object-contain p-2"
                        data-ai-hint="customer testimonial"
                        unoptimized={img.imageUrl.includes('imgur')}
                      />
                    )}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-12 h-12 w-12 border-2 border-white/10 bg-white/5 text-white hover:bg-primary" />
            <CarouselNext className="hidden md:flex -right-12 h-12 w-12 border-2 border-white/10 bg-white/5 text-white hover:bg-primary" />
          </Carousel>
        </div>
        
        <div className="mt-12 text-center text-sm text-muted-foreground">
          <p>Arraste para ver mais depoimentos reais de nossos alunos.</p>
        </div>
      </div>
    </section>
  );
}
