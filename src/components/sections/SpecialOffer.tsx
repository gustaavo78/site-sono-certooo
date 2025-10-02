import { Button } from "@/components/ui/button";
import { BadgePercent, CheckCircle, Zap } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const includedFeatures = [
  "Métodos testados para adormecer rapidamente",
  "O passo a passo para superar a insônia",
  "Plano guiado para aliviar a ansiedade em 7 dias",
  "Segredos sobre chás que induzem ao relaxamento",
  "Como blindar sua rotina contra os sabotadores do sono",
  "A conexão entre sono e uma aparência rejuvenescida",
  "Técnicas exclusivas para um descanso profundo",
  "Dicas práticas para noites de sono perfeitas",
  "Suporte individual e exclusivo via WhatsApp",
];

export default function SpecialOffer() {
  const offerImage = PlaceHolderImages.find(img => img.id === "special-offer-image");

  return (
    <section className="text-center rounded-xl border border-primary/20 bg-card shadow-xl p-8 animate-fade-in-down">
      <div className="mx-auto max-w-2xl">
        <div className="inline-block bg-primary/10 p-3 rounded-full mb-4">
          <BadgePercent className="w-10 h-10 text-primary" />
        </div>
        <h3 className="font-headline text-3xl font-bold text-foreground">
          Sua Jornada Para um Sono Perfeito Começa Agora
        </h3>
        <p className="mt-2 max-w-2xl mx-auto text-muted-foreground">
          Aproveite nossa oferta especial de lançamento e tenha acesso imediato a um conteúdo transformador.
        </p>

        {offerImage && (
            <div className="my-8 animate-fade-in-down">
                <Image
                    src={offerImage.imageUrl}
                    alt={offerImage.description}
                    width={600}
                    height={300}
                    className="rounded-lg shadow-lg mx-auto"
                    data-ai-hint={offerImage.imageHint}
                />
            </div>
        )}

        <p className="mt-6 text-lg font-semibold text-primary animate-fade-in-down">
            E para você que completou o quiz, preparamos um desconto especial.
        </p>

        <div className="mt-8 flex items-baseline justify-center gap-x-4">
            <span className="text-xl font-medium text-muted-foreground line-through">De R$37,90</span>
            <span className="text-5xl font-extrabold text-foreground">Por R$17,90</span>
        </div>

        <div className="mt-8">
            <Button size="lg" className="font-bold text-lg shadow-lg hover:shadow-primary/50 transition-shadow bg-primary text-primary-foreground hover:bg-primary/90 w-full md:w-auto">
                <Zap className="mr-2 h-5 w-5" />
                Quero Acesso Imediato
            </Button>
        </div>

        <div className="mt-10 text-left">
            <h4 className="text-xl font-semibold font-headline text-center text-foreground mb-6">Ao garantir seu acesso hoje, você recebe:</h4>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 text-muted-foreground">
                {includedFeatures.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 flex-shrink-0 text-primary" />
                    <span>{feature}</span>
                </li>
                ))}
            </ul>
        </div>
      </div>
    </section>
  );
}
