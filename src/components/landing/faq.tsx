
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
      q: "Como recebo o acesso ao material?",
      a: "O acesso é imediato! Assim que o seu pagamento for confirmado, você receberá um e-mail com os links para download e acesso ao dashboard exclusivo."
    },
    {
      q: "Preciso ter conhecimento avançado em Excel?",
      a: "Não! Todas as planilhas foram desenvolvidas para serem fáceis e intuitivas. Basta preencher as células indicadas e os cálculos/gráficos são gerados automaticamente."
    },
    {
      q: "O pagamento é único ou mensalidade?",
      a: "O pagamento é único! Você paga uma vez e tem acesso conforme o plano escolhido. Sem cobranças recorrentes no seu cartão."
    },
    {
      q: "As planilhas funcionam no Google Sheets?",
      a: "Sim! Elas são compatíveis tanto com o Microsoft Excel quanto com o Google Sheets, mantendo todas as funcionalidades e fórmulas."
    },
    {
      q: "E se eu não gostar do produto?",
      a: "Oferecemos garantia incondicional conforme o seu plano (7 dias no Básico ou 14 dias no Premium). Se por qualquer motivo você não ficar satisfeito, basta nos enviar um e-mail e devolvemos 100% do seu dinheiro."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-secondary mb-4">
              Dúvidas Frequentes
            </h2>
            <p className="text-muted-foreground">Tudo o que você precisa saber antes de adquirir o PlanilhaPro Pack.</p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border rounded-xl px-4 bg-slate-50 border-slate-200">
                <AccordionTrigger className="text-left font-bold text-secondary hover:no-underline">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-16 p-8 bg-green-50 border-2 border-dashed border-primary/30 rounded-[2.5rem] flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
            <div className="relative shrink-0">
              <div className="w-24 h-24 bg-primary text-white rounded-full flex flex-col items-center justify-center text-center font-bold text-lg leading-tight relative z-10 shadow-lg px-2">
                <span>ATÉ 14</span>
                <span>DIAS</span>
              </div>
              <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping"></div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-secondary flex items-center justify-center md:justify-start gap-2">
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
