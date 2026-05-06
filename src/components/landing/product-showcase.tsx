import { Card, CardContent } from '@/components/ui/card';
import { 
  Wallet, 
  Briefcase, 
  PieChart, 
  CheckSquare, 
  GraduationCap, 
  Box, 
  TrendingUp, 
  Users, 
  FileText, 
  Plus,
  Sparkles,
  Layers
} from 'lucide-react';

export function ProductShowcase() {
  const categories = [
    {
      icon: <Wallet className="h-8 w-8 text-primary" />,
      title: "Finanças Pessoais",
      desc: "Controle de gastos, orçamento mensal, dívidas, cartão, metas e planejamento financeiro."
    },
    {
      icon: <Briefcase className="h-8 w-8 text-primary" />,
      title: "Negócios",
      desc: "Controle de vendas, clientes, estoque, pedidos, caixa e organização comercial."
    },
    {
      icon: <PieChart className="h-8 w-8 text-primary" />,
      title: "Dashboards",
      desc: "Modelos visuais com gráficos, indicadores e painéis prontos para análise."
    },
    {
      icon: <CheckSquare className="h-8 w-8 text-primary" />,
      title: "Produtividade",
      desc: "Planejamento semanal, tarefas, hábitos, metas e organização da rotina."
    },
    {
      icon: <GraduationCap className="h-8 w-8 text-primary" />,
      title: "Estudos",
      desc: "Cronogramas, controle de matérias, simulados, revisões e planejamento."
    },
    {
      icon: <Box className="h-8 w-8 text-primary" />,
      title: "Estoque",
      desc: "Entrada e saída de produtos, fornecedores, inventário e controle geral."
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-primary" />,
      title: "Fluxo de Caixa",
      desc: "Entradas, saídas, saldo, despesas e acompanhamento financeiro."
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Clientes e Vendas",
      desc: "Cadastro de clientes, histórico de vendas, controle de pedidos e acompanhamento."
    },
    {
      icon: <FileText className="h-8 w-8 text-primary" />,
      title: "Documentos e Organização",
      desc: "Modelos úteis para rotina administrativa, planejamento e controle."
    },
    {
      icon: <Plus className="h-8 w-8 text-primary" />,
      title: "E muito mais",
      desc: "Diversos modelos para facilitar sua organização sem começar do zero."
    }
  ];

  return (
    <section id="categorias" className="py-24 bg-background border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-white mb-4">
            Veja alguns tipos de planilhas que você pode receber
          </h2>
          <p className="text-lg text-muted-foreground">
            O pack reúne modelos para diferentes necessidades do dia a dia, seja para uso pessoal, profissional ou para organizar um pequeno negócio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <Card key={i} className="border border-white/10 shadow-md hover:shadow-primary/5 hover:border-primary/30 transition-all bg-white/5 rounded-2xl overflow-hidden group">
              <CardContent className="p-8">
                <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-primary/20">
                  {cat.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{cat.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{cat.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-20 text-center">
          <div className="inline-flex flex-col md:flex-row items-center gap-4 px-8 py-5 rounded-[2rem] bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 text-white font-medium border border-primary/20 shadow-lg shadow-primary/5">
            <div className="flex items-center gap-2 text-primary font-bold">
              <Layers className="h-5 w-5" />
              <span className="text-xl">BIBLIOTECA COMPLETA:</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg text-white/90">+18.000 Planilhas Profissionais e 100% Editáveis</span>
              <Sparkles className="h-5 w-5 text-accent animate-pulse" />
            </div>
          </div>
          <p className="mt-4 text-white/40 text-sm font-medium uppercase tracking-widest">Acesso Vitalício & Imediato</p>
        </div>
      </div>
    </section>
  );
}
