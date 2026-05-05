
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Smartphone, FileText, Presentation, Award, Star } from 'lucide-react';

export function BonusSection() {
  const meuFluxoImage = PlaceHolderImages.find(img => img.id === 'meu-fluxo-app');
  
  const bonuses = [
    {
      id: 'bonus-contracts',
      icon: <FileText className="h-10 w-10 text-orange-500" />,
      title: "50 Modelos de Contratos",
      desc: "Modelos editáveis em Word para diversos tipos de serviços e parcerias.",
      value: "R$ 197,00"
    },
    {
      id: 'bonus-ppt',
      icon: <Presentation className="h-10 w-10 text-blue-500" />,
      title: "Templates de PowerPoint",
      desc: "Apresentações profissionais prontas para impressionar clientes e investidores.",
      value: "R$ 147,00"
    }
  ];

  return (
    <section id="bonus" className="py-24 bg-secondary text-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-primary/20 text-accent font-bold mb-4">
            <Award className="h-4 w-4" /> BÔNUS EXCLUSIVOS
          </div>
          <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4">
            Turbine seu Plano Premium com Super Bônus
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            Além das planilhas, você recebe ferramentas complementares que valeriam mais de R$ 500,00 se compradas separadamente.
          </p>
        </div>

        {/* Meu Fluxo App Feature */}
        <div className="bg-white/5 rounded-3xl p-8 md:p-12 mb-16 border border-white/10 relative overflow-hidden">
          <div className="flex flex-col lg:flex-row items-center gap-12 relative z-10">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 text-accent font-bold">
                <Smartphone className="h-6 w-6" /> APP MEU FLUXO (Mobile)
              </div>
              <h3 className="text-3xl font-bold">Controle Financeiro na Palma da Mão</h3>
              <p className="text-white/80 text-lg">
                Exclusivo para o Plano Premium, o App Meu Fluxo é a ferramenta ideal para pequenos empreendedores que precisam separar finanças pessoais de empresariais de forma rápida.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center shrink-0">✓</div>
                  <span>Controle de entradas e saídas instantâneo</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center shrink-0">✓</div>
                  <span>Registro de retiradas pessoais (Pró-labore)</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center shrink-0">✓</div>
                  <span>Sincronização com o painel principal</span>
                </li>
              </ul>
            </div>
            <div className="flex-1 flex justify-center w-full">
              {meuFluxoImage?.imageUrl && (
                <div className="relative w-[280px] h-[560px] md:w-[320px] md:h-[640px] rounded-[2.5rem] overflow-hidden shadow-2xl border-[8px] border-zinc-900 bg-[#13463C]">
                  <Image 
                    src={meuFluxoImage.imageUrl} 
                    alt="App Demo"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
              )}
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] -z-0"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {bonuses.map((bonus, i) => (
            <Card key={i} className="bg-white/5 border-white/10 text-white hover:bg-white/10 transition-colors">
              <CardContent className="p-8 flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left">
                <div className="bg-white/10 p-4 rounded-2xl shrink-0">
                  {bonus.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
                    <h4 className="text-xl font-bold">{bonus.title}</h4>
                    <span className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded font-bold line-through">{bonus.value}</span>
                  </div>
                  <p className="text-white/60">{bonus.desc}</p>
                  <div className="mt-4 flex items-center gap-2 text-accent font-bold text-sm">
                    <Star className="h-4 w-4 fill-accent" /> GRATUITO NO PREMIUM
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
