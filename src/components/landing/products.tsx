import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export function Products() {
  const products = [
    {
      id: 'product-marble-white',
      title: "Mármores",
      desc: "A elegância clássica do Mármore Carrara, Travertino e modelos nacionais exclusivos.",
      tags: ["Clássico", "Nobre", "Bancadas"]
    },
    {
      id: 'product-granite',
      title: "Granitos",
      desc: "Resistência máxima para cozinhas e áreas externas com as cores mais modernas do mercado.",
      tags: ["Resistente", "Moderno", "Cozinhas"]
    },
    {
      id: 'product-quartz',
      title: "Quartzos e Industrializados",
      desc: "Superfícies tecnológicas com cores sólidas e resistência superior a riscos e manchas.",
      tags: ["Tecnologia", "Minimalista", "Design"]
    }
  ];

  return (
    <section id="produtos" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Nossas Pedras</h2>
          <p className="text-slate-600 text-lg">
            Variedade em tons e texturas para cada estilo de projeto. Do rústico ao ultra-moderno.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {products.map((product, i) => {
            const img = PlaceHolderImages.find(p => p.id === product.id);
            return (
              <Card key={i} className="overflow-hidden border-none shadow-lg rounded-3xl group">
                <div className="relative h-64 w-full overflow-hidden">
                  {img && (
                    <Image
                      src={img.imageUrl}
                      alt={product.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 flex gap-2">
                    {product.tags.map((tag, j) => (
                      <span key={j} className="text-[10px] font-bold bg-white/20 backdrop-blur-md text-white px-2 py-1 rounded-full uppercase tracking-widest border border-white/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-4">{product.title}</h3>
                  <p className="text-slate-600 mb-8 leading-relaxed">
                    {product.desc}
                  </p>
                  <Button variant="outline" className="w-full rounded-full border-primary text-primary hover:bg-primary hover:text-white" asChild>
                    <a href="https://wa.me/5562999999999">Ver Opções no Catálogo</a>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}