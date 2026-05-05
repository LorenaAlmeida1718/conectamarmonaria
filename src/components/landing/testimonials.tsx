
import { Star, Quote } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Testimonials() {
  const testimonials = [
    {
      name: "Ricardo Silva",
      role: "Empreendedor Digital",
      content: "As planilhas mudaram o jogo da minha empresa. Antes eu perdia horas criando fórmulas, agora só preencho e vejo os dashboards prontos.",
      avatar: PlaceHolderImages.find(img => img.id === 'testimonial-1')?.imageUrl
    },
    {
      name: "Mariana Costa",
      role: "Gestora Financeira",
      content: "O pack é extremamente completo. O dashboard de fluxo de caixa é profissional e muito fácil de usar. Valeu cada centavo do investimento.",
      avatar: PlaceHolderImages.find(img => img.id === 'testimonial-2')?.imageUrl
    },
    {
      name: "Carlos Eduardo",
      role: "Autônomo",
      content: "Eu não tinha controle nenhum dos meus gastos. O App Meu Fluxo que vem no bônus me ajudou a separar finalmente minhas contas pessoais.",
      avatar: PlaceHolderImages.find(img => img.id === 'testimonial-3')?.imageUrl
    },
    {
      name: "Fernanda Lima",
      role: "Dona de Loja",
      content: "O controle de estoque e vendas é fantástico. Economizei muito tempo e agora tenho clareza de onde meu dinheiro está indo.",
      avatar: PlaceHolderImages.find(img => img.id === 'testimonial-4')?.imageUrl
    },
    {
      name: "João Pedro",
      role: "Consultor",
      content: "Os modelos de dashboards impressionam os clientes. É uma ferramenta indispensável para quem quer passar profissionalismo.",
      avatar: PlaceHolderImages.find(img => img.id === 'testimonial-5')?.imageUrl
    }
  ];

  return (
    <section id="depoimentos" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-secondary mb-4">
            Quem usa, aprova e recomenda
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Mais de 5.000 pessoas já transformaram sua gestão com o PlanilhaPro Pack.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className={`bg-slate-50 p-8 rounded-3xl border border-slate-100 relative transition-transform hover:scale-[1.02] ${i >= 3 ? 'lg:col-span-1' : ''}`}>
              <Quote className="absolute top-6 right-8 h-12 w-12 text-primary/10" />
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-orange-400 text-orange-400" />
                ))}
              </div>
              <p className="text-slate-700 italic mb-8 relative z-10 text-base leading-relaxed">"{t.content}"</p>
              <div className="flex items-center gap-4">
                <div className="relative h-14 w-14 rounded-full overflow-hidden border-2 border-primary/20 bg-slate-200 shadow-sm">
                  {t.avatar ? (
                    <Image 
                      src={t.avatar} 
                      alt={t.name} 
                      fill 
                      className="object-cover"
                      data-ai-hint="person portrait"
                      unoptimized={t.avatar.includes('imgur')}
                    />
                  ) : null}
                </div>
                <div>
                  <h4 className="font-bold text-secondary">{t.name}</h4>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
