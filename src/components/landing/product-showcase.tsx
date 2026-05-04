import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function ProductShowcase() {
  const showcaseItems = [
    { 
      id: 'dashboard-finance', 
      title: "Controle Financeiro Fluxo de Caixa", 
      badge: "Mais Vendida",
      description: "Visão completa de entradas, saídas e saldos mensais/anuais."
    },
    { 
      id: 'dashboard-sales', 
      title: "CRM e Funil de Vendas", 
      badge: "Essencial",
      description: "Acompanhe seus leads e converta mais vendas com indicadores claros."
    }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-secondary mb-4">
            Um ecossistema completo de gestão
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Planilhas desenvolvidas por especialistas em BI para oferecer a melhor experiência visual e analítica.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {showcaseItems.map((item) => {
            const imgData = PlaceHolderImages.find(img => img.id === item.id);
            return (
              <Card key={item.id} className="overflow-hidden border-none shadow-xl hover:shadow-2xl transition-shadow group">
                <div className="relative h-64 overflow-hidden bg-slate-200">
                  {imgData?.imageUrl ? (
                    <Image 
                      src={imgData.imageUrl} 
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      data-ai-hint="spreadsheet dashboard"
                    />
                  ) : null}
                  <Badge className="absolute top-4 right-4 bg-primary text-white font-bold px-3 py-1">
                    {item.badge}
                  </Badge>
                </div>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-secondary mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground italic">...e outras mais de 98 planilhas em categorias variadas.</p>
        </div>
      </div>
    </section>
  );
}