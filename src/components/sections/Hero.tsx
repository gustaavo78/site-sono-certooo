import { BedDouble } from "lucide-react";

export default function Hero() {
  return (
    <section className="text-center animate-fade-in-down pt-16">
      <div className="inline-block bg-primary/10 p-4 rounded-full">
        <BedDouble className="w-12 h-12 text-primary" />
      </div>
      <h1 className="mt-6 font-headline text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight">
        Dê um fim às noites em claro.
      </h1>
      <p className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-muted-foreground">
        Recupere a qualidade do seu sono e a energia dos seus dias com uma solução natural e eficaz.
      </p>
    </section>
  );
}
