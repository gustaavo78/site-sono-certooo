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
    <section className="text-center rounded-xl border border-primary/20 bg-card shadow-xl p-4 sm:p-6 lg:p-8 animate-fade-in-down">
      <div className="mx-auto max-w-2xl">
        <div className="inline-block bg-primary/10 p-2 sm:p-3 rounded-full mb-3 sm:mb-4">
          <BadgePercent className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
        </div>
        <h3 className="font-headline text-xl sm:text-2xl lg:text-3xl font-bold text-foreground px-2">
          Sua Jornada Para um Sono Perfeito Começa Agora
        </h3>
        <p className="mt-2 max-w-2xl mx-auto text-sm sm:text-base text-muted-foreground px-2">
          Aproveite nossa oferta especial de lançamento e tenha acesso imediato a um conteúdo transformador.
        </p>

        {offerImage && (
            <div className="my-6 sm:my-8 animate-fade-in-down">
                <Image
                    src={offerImage.imageUrl}
                    alt={offerImage.description}
                    width={600}
                    height={300}
                    className="rounded-lg shadow-lg mx-auto w-full h-auto"
                    data-ai-hint={offerImage.imageHint}
                />
            </div>
        )}

        <p className="mt-4 sm:mt-6 text-base sm:text-lg font-semibold text-primary animate-fade-in-down px-2">
            E para você que completou o quiz, preparamos um desconto especial.
        </p>

        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center sm:items-baseline justify-center gap-2 sm:gap-x-4">
            <span className="text-lg sm:text-xl font-medium text-muted-foreground line-through">De R$37,90</span>
            <span className="text-4xl sm:text-5xl font-extrabold text-foreground">Por R$17,90</span>
        </div>

        <div className="mt-6 sm:mt-8 px-4">
            <Button size="lg" className="font-bold text-base sm:text-lg shadow-lg hover:shadow-primary/50 transition-shadow bg-primary text-primary-foreground hover:bg-primary/90 w-full md:w-auto">
                <Zap className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                Quero Acesso Imediato
            </Button>
        </div>

        <div className="mt-8 sm:mt-10 text-left">
            <h4 className="text-lg sm:text-xl font-semibold font-headline text-center text-foreground mb-4 sm:mb-6 px-2">Ao garantir seu acesso hoje, você recebe:</h4>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-3 sm:gap-y-4 gap-x-4 sm:gap-x-8 text-muted-foreground">
                {includedFeatures.map((feature, index) => (
                <li key={index} className="flex items-start gap-2 sm:gap-3">
                    <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0 text-primary mt-0.5" />
                    <span className="text-sm sm:text-base">{feature}</span>
                </li>
                ))}
            </ul>
        </div>
      </div>
    </section>
  );
}
