import { Star, Quote } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Testimonials() {
  const testimonials = [
    {
      name: "Ricardo Silva",
      role: "Pequeno Empreendedor",
      content: "As planilhas mudaram o jogo da minha empresa. Antes eu perdia horas criando fórmulas, agora só preencho e vejo os dashboards prontos.",
      avatar: PlaceHolderImages.find(img => img.id === 'avatar-1')?.imageUrl
    },
    {
      name: "Mariana Costa",
      role: "Gestora Financeira",
      content: "O pack é extremamente completo. O dashboard de fluxo de caixa é profissional e muito fácil de usar. Valeu cada centavo do investimento.",
      avatar: PlaceHolderImages.find(img => img.id === 'avatar-2')?.imageUrl
    },
    {
      name: "Carlos Eduardo",
      role: "Freelancer",
      content: "Eu não tinha controle nenhum dos meus gastos. O App Meu Fluxo que vem no bônus me ajudou a separar finalmente minhas contas pessoais.",
      avatar: PlaceHolderImages.find(img => img.id === 'avatar-3')?.imageUrl
    }
  ];

  return (
    <section id="depoimentos" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-secondary mb-4">
            Quem usa, aprova e recomenda
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Mais de 5.000 pessoas já transformaram sua gestão com o PlanilhaPro Pack.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-slate-50 p-8 rounded-3xl border border-slate-100 relative">
              <Quote className="absolute top-6 right-8 h-12 w-12 text-primary/10" />
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-orange-400 text-orange-400" />
                ))}
              </div>
              <p className="text-slate-700 italic mb-8 relative z-10">"{t.content}"</p>
              <div className="flex items-center gap-4">
                <div className="relative h-12 w-12 rounded-full overflow-hidden border-2 border-primary/20 bg-slate-200">
                  {t.avatar ? (
                    <Image 
                      src={t.avatar} 
                      alt={t.name} 
                      fill 
                      className="object-cover"
                      data-ai-hint="person portrait"
                    />
                  ) : null}
                </div>
                <div>
                  <h4 className="font-bold text-secondary">{t.name}</h4>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}