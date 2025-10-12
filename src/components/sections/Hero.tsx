import { Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Bed } from "lucide-react";

export default function Hero() {
  return (
    <section className="text-center animate-fade-in-down pt-8 sm:pt-12 lg:pt-16">
      <div className="inline-block bg-primary/10 p-3 sm:p-4 rounded-full">
        <Bed className="w-10 h-10 sm:w-12 sm:h-12 text-primary" />
      </div>
      <h1 className="mt-4 sm:mt-6 font-headline text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight px-2">
        Dê um fim às noites em claro.
      </h1>
      <p className="mt-4 sm:mt-6 max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-muted-foreground px-4">
        Recupere a qualidade do seu sono e a energia dos seus dias com uma solução natural e eficaz.
      </p>
      <div className="mt-6 sm:mt-8 lg:mt-10 px-4">
        <Link href="#oferta" passHref>
            <Button size="lg" className="font-bold text-base sm:text-lg shadow-lg hover:shadow-primary/50 transition-shadow bg-primary text-primary-foreground hover:bg-primary/90 animate-fade-in-down w-full sm:w-auto" style={{ animationDelay: '300ms' }}>
                <Zap className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                Quero Acesso Imediato
            </Button>
        </Link>
      </div>
    </section>
  );
}
