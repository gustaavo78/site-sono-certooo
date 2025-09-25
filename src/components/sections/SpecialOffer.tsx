import { Button } from "@/components/ui/button";
import { BadgePercent, Zap } from "lucide-react";

export default function SpecialOffer() {
  return (
    <section className="text-center rounded-xl border border-primary/20 bg-card shadow-xl p-8 animate-fade-in-down">
       <div className="inline-block bg-primary/10 p-3 rounded-full mb-4">
        <BadgePercent className="w-10 h-10 text-primary" />
      </div>
      <h3 className="font-headline text-3xl font-bold text-foreground">
        Pronto para Noites Melhores?
      </h3>
      <p className="mt-2 max-w-2xl mx-auto text-muted-foreground">
        Aproveite nossa oferta especial de lançamento! Compre agora e tenha acesso imediato a um conteúdo exclusivo, além de bônus para otimizar ainda mais sua rotina de sono.
      </p>
      <div className="mt-8">
        <Button size="lg" className="font-bold text-lg shadow-lg hover:shadow-primary/50 transition-shadow bg-primary text-primary-foreground hover:bg-primary/90">
          <Zap className="mr-2 h-5 w-5" />
          Quero Acesso Imediato
        </Button>
      </div>
    </section>
  );
}
