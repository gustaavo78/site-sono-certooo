import Image from "next/image";

export default function Guarantee() {
  return (
    <section className="bg-card/50 rounded-xl p-4 sm:p-6 lg:p-8 text-center animate-fade-in-down border border-primary/20 shadow-lg">
      <Image
        src="https://i.imgur.com/z5FknK1.png"
        alt="Selo de Garantia de 7 Dias"
        width={140}
        height={140}
        className="mx-auto mb-3 sm:mb-4 w-24 h-24 sm:w-32 sm:h-32 lg:w-36 lg:h-36"
        data-ai-hint="guarantee badge"
      />
      <h3 className="font-headline text-xl sm:text-2xl lg:text-3xl font-bold text-foreground px-2">
        Sua Satisfação ou Seu Dinheiro de Volta
      </h3>
      <p className="mt-2 text-base sm:text-lg font-semibold text-primary">
        Garantia Incondicional de 7 Dias
      </p>
      <p className="mt-3 sm:mt-4 max-w-3xl mx-auto text-sm sm:text-base text-muted-foreground px-2">
        Temos tanta confiança que você vai transformar suas noites que oferecemos uma garantia de satisfação total. Se, por qualquer motivo, você não sentir uma melhora significativa no seu sono em até 7 dias, basta nos enviar um e-mail e devolveremos 100% do seu investimento. Sem perguntas, sem burocracia. O risco é todo nosso.
      </p>
    </section>
  );
}