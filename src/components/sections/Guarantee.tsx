import Image from "next/image";

export default function Guarantee() {
  return (
    <section className="bg-card/50 rounded-xl p-8 text-center animate-fade-in-down border border-primary/20 shadow-lg">
      <Image
        src="https://i.imgur.com/z5FknK1.png"
        alt="Selo de Garantia de 7 Dias"
        width={140}
        height={140}
        className="mx-auto mb-4"
        data-ai-hint="guarantee badge"
      />
      <h3 className="font-headline text-3xl font-bold text-foreground">
        Sua Satisfação ou Seu Dinheiro de Volta
      </h3>
      <p className="mt-2 text-lg font-semibold text-primary">
        Garantia Incondicional de 7 Dias
      </p>
      <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
        Temos tanta confiança que você vai transformar suas noites que oferecemos uma garantia de satisfação total. Se, por qualquer motivo, você não sentir uma melhora significativa no seu sono em até 7 dias, basta nos enviar um e-mail e devolveremos 100% do seu investimento. Sem perguntas, sem burocracia. O risco é todo nosso.
      </p>
    </section>
  );
}