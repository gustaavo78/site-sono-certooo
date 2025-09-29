import { Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import AnimatedSheepLogo from "../AnimatedSheepLogo";

export default function Hero() {
  return (
    <section className="text-center animate-fade-in-down pt-16">
      <div className="inline-block bg-primary/10 p-4 rounded-full">
        <AnimatedSheepLogo className="w-12 h-12 text-primary" />
      </div>
      <h1 className="mt-6 font-headline text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight">
        Dê um fim às noites em claro.
      </h1>
      <p className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-muted-foreground">
        Recupere a qualidade do seu sono e a energia dos seus dias com uma solução natural e eficaz.
      </p>
      <div className="mt-10">
        <Link href="#oferta" passHref>
            <Button size="lg" className="font-bold text-lg shadow-lg hover:shadow-primary/50 transition-shadow bg-primary text-primary-foreground hover:bg-primary/90 animate-fade-in-down" style={{ animationDelay: '300ms' }}>
                <Zap className="mr-2 h-5 w-5" />
                Quero Acesso Imediato
            </Button>
        </Link>
      </div>
    </section>
  );
}
