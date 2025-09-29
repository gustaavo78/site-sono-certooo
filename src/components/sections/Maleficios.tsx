import { BrainCircuit, Frown, HeartPulse, Skull, TrendingDown } from "lucide-react";

const maleficios = [
  {
    icon: BrainCircuit,
    title: "Declínio Cognitivo",
    description: "A falta de sono afeta sua memória, concentração e capacidade de tomar decisões.",
  },
  {
    icon: HeartPulse,
    title: "Riscos à Saúde",
    description: "Aumenta o risco de doenças cardíacas, diabetes e enfraquece o sistema imunológico.",
  },
  {
    icon: Frown,
    title: "Instabilidade Emocional",
    description: "Leva à irritabilidade, ansiedade, estresse e pode contribuir para a depressão.",
  },
  {
    icon: TrendingDown,
    title: "Queda na Produtividade",
    description: "Diminui sua energia, foco e desempenho nas atividades diárias e no trabalho.",
  },
];

export default function Maleficios() {
  return (
    <section className="bg-destructive/10 rounded-xl p-8 animate-fade-in-down border border-destructive/30 shadow-2xl shadow-destructive/10 text-center">
      <div className="inline-block bg-destructive/20 p-3 rounded-full mb-4">
        <Skull className="w-10 h-10 text-destructive" />
      </div>
      <h2 className="font-headline text-3xl font-bold text-destructive mb-4">
        Os Riscos de Noites Mal Dormidas
      </h2>
      <p className="text-muted-foreground max-w-3xl mx-auto mb-10">
        Ignorar a insônia não afeta apenas seu humor. As consequências de um sono de má qualidade são sérias e impactam sua saúde física e mental.
      </p>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
        {maleficios.map((item, index) => (
          <div key={index} className="flex items-start gap-4 p-4 rounded-lg transition-all duration-300 hover:bg-destructive/10">
            <div className="flex-shrink-0">
              <item.icon className="w-8 h-8 text-destructive" />
            </div>
            <div>
              <h4 className="font-headline text-lg font-bold text-foreground mb-1">{item.title}</h4>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
