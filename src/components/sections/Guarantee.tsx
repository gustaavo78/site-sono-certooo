import { BadgeCheck } from "lucide-react";

export default function Guarantee() {
  return (
    <section className="bg-card/50 rounded-xl p-8 text-center animate-fade-in-down border border-primary/20 shadow-lg">
      <div className="inline-block bg-primary/10 p-3 rounded-full mb-4">
        <BadgeCheck className="w-10 h-10 text-primary" />
      </div>
      <h3 className="font-headline text-2xl font-bold text-foreground">
        Garantia de Satisfação Total
      </h3>
      <p className="mt-2 max-w-2xl mx-auto text-muted-foreground">
        Temos tanta confiança nos resultados que oferecemos uma garantia de satisfação. Se você não sentir uma melhora significativa no seu sono em 30 dias, devolvemos seu dinheiro. Sem perguntas, sem burocracia. Seu bem-estar é nossa prioridade.
      </p>
    </section>
  );
}
