import { BrainCircuit, Frown, HeartPulse, Hourglass, TrendingDown } from "lucide-react";

const maleficios = [
  {
    icon: BrainCircuit,
    title: "Declínio Cognitivo",
    description: "A privação do sono afeta diretamente a memória, a concentração e a capacidade de tomar decisões claras e lógicas.",
  },
  {
    icon: HeartPulse,
    title: "Riscos à Saúde",
    description: "Aumenta significativamente o risco de doenças cardíacas, diabetes e enfraquece o sistema imunológico, deixando o corpo vulnerável.",
  },
  {
    icon: Frown,
    title: "Instabilidade Emocional",
    description: "Resulta em irritabilidade, ansiedade, estresse crônico e pode ser um gatilho para o desenvolvimento de quadros de depressão.",
  },
  {
    icon: TrendingDown,
    title: "Queda na Produtividade",
    description: "Diminui drasticamente sua energia, foco e desempenho nas atividades diárias, afetando sua vida profissional e pessoal.",
  },
  {
    icon: Hourglass,
    title: "Envelhecimento Precoce",
    description: "A falta de um sono reparador acelera o envelhecimento da pele, resultando em rugas, olheiras e perda de elasticidade.",
  }
];

export default function Maleficios() {
  return (
    <section className="bg-destructive/10 rounded-xl p-8 animate-fade-in-down border border-destructive/30 shadow-2xl shadow-destructive/10 text-center">
      <h2 className="font-headline text-3xl font-bold text-destructive mb-4">
        Os Riscos de Noites Mal Dormidas
      </h2>
      <p className="text-muted-foreground max-w-3xl mx-auto mb-12">
        Ignorar a insônia não afeta apenas seu humor. As consequências de um sono de má qualidade são sérias e impactam sua saúde física, mental e até sua aparência.
      </p>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
        {maleficios.map((item, index) => (
          <div key={index} className="flex items-start gap-4 p-6 rounded-lg transition-all duration-300 hover:bg-destructive/10 border border-transparent hover:border-destructive/20">
            <div className="flex-shrink-0 pt-1">
              <item.icon className="w-8 h-8 text-destructive" />
            </div>
            <div>
              <h4 className="font-headline text-lg font-bold text-foreground mb-2">{item.title}</h4>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}