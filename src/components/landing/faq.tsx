import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ShieldCheck } from "lucide-react";

export function FAQ() {
  const faqs = [
    {
      q: "Preciso saber Excel para usar as planilhas?",
      a: "Não. As planilhas já vêm prontas. Você só precisa abrir, editar os campos necessários e adaptar para sua realidade."
    },
    {
      q: "Funciona no Google Sheets?",
      a: "A maioria dos modelos pode ser usada ou adaptada no Excel e Google Sheets. Alguns recursos mais avançados podem funcionar melhor no Excel."
    },
    {
      q: "Funciona no celular?",
      a: "Algumas planilhas podem ser abertas no celular, mas a melhor experiência geralmente é no computador ou notebook, principalmente para editar com mais conforto."
    },
    {
      q: "Recebo o acesso na hora?",
      a: "Sim. Após a confirmação do pagamento, você recebe as instruções para acessar o material."
    },
    {
      q: "O pagamento é único?",
      a: "Sim. Você paga uma vez. Não é mensalidade."
    },
    {
      q: "Qual a diferença entre o Básico e o Premium?",
      a: "O Plano Básico inclui o pack seco de planilhas e garantia de 7 dias. O Plano Premium inclui o pack completo, bônus exclusivos e garantia de 14 dias."
    },
    {
      q: "O App Meu Fluxo vem em qual plano?",
      a: "O Meu Fluxo é bônus exclusivo do Plano Premium."
    },
    {
      q: "Posso usar as planilhas no meu negócio?",
      a: "Sim. Você pode usar as planilhas para organizar sua rotina, suas finanças ou seu pequeno negócio."
    },
    {
      q: "Posso revender o pack?",
      a: "Somente se adicionar a Licença Simples de Revenda no checkout. Sem essa licença, o material é apenas para uso próprio."
    },
    {
      q: "A Licença de Revenda inclui a marca e a página de vendas?",
      a: "Não. A Licença Simples de Revenda permite revender o pack usando sua própria estrutura. Ela não inclui marca, nome original, página de vendas, criativos, funil pronto, suporte, Meu Fluxo ou revenda da própria licença."
    },
    {
      q: "E se eu não gostar?",
      a: "Você pode solicitar reembolso dentro do prazo de garantia do plano escolhido: 7 dias no Básico e 14 dias no Premium."
    }
  ];

  return (
    <section className="py-24 bg-background border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-white mb-4">
              Perguntas Frequentes
            </h2>
            <p className="text-muted-foreground">Tudo o que você precisa saber antes de adquirir o PlanilhaPro Pack.</p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border border-white/10 rounded-xl px-4 bg-white/5">
                <AccordionTrigger className="text-left font-bold text-white hover:no-underline">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-16 p-8 bg-primary/5 border-2 border-dashed border-primary/30 rounded-[2.5rem] flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
            <div className="relative shrink-0 flex justify-center items-center">
              <div className="w-24 h-24 bg-primary text-white rounded-full flex flex-col items-center justify-center text-center font-bold text-lg leading-tight relative z-10 shadow-lg px-2">
                <span>ATÉ 14</span>
                <span>DIAS</span>
              </div>
              <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping"></div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white flex items-center justify-center md:justify-start gap-2">
                <ShieldCheck className="h-6 w-6 text-primary" /> Teste com Segurança
              </h3>
              <p className="text-muted-foreground mt-2 leading-relaxed">
                No Plano Básico você tem 7 dias e no Plano Premium você tem 14 dias de garantia. Você acessa o material, vê por dentro, testa as planilhas e decide com calma.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
