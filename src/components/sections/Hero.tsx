import { Moon } from "lucide-react";

export default function Hero() {
  return (
    <section className="text-center animate-fade-in-down">
      <div className="flex justify-center items-center">
        <Moon className="w-12 h-12 text-primary" />
      </div>
      <h1 className="mt-4 font-headline text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground">
        DormirBem
      </h1>
      <p className="mt-4 max-w-2xl mx-auto text-lg sm:text-xl text-muted-foreground">
        Sua jornada para um sono profundo e reparador começa aqui. Recupere suas noites e transforme seus dias.
      </p>
    </section>
  );
}
