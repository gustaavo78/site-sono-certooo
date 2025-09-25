import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

const topics = [
  { name: "Benefícios", href: "#beneficios" },
  { name: "Depoimentos", href: "#depoimentos" },
  { name: "Garantia", href: "#garantia" },
  { name: "Oferta Especial", href: "#oferta" },
];

const sleepNotes = [
    "Melhora a memória e o aprendizado.",
    "Fortalece o sistema imunológico.",
    "Reduz o estresse e melhora o humor.",
    "Ajuda a manter um peso saudável.",
    "Aumenta a energia e a disposição."
]

export default function ProductSection() {
  const productImage = PlaceHolderImages.find((img) => img.id === "product-image");

  return (
    <section className="animate-fade-in-down grid md:grid-cols-2 gap-12 items-center">
      {productImage && (
        <div className="flex justify-center">
          <Image
            src={productImage.imageUrl}
            alt={productImage.description}
            width={400}
            height={400}
            className="rounded-lg shadow-2xl"
            data-ai-hint={productImage.imageHint}
          />
        </div>
      )}
      <div className="text-left">
        <h2 className="font-headline text-3xl font-bold text-foreground mb-4">
            A Chave para Noites Revigorantes
        </h2>
        <p className="text-muted-foreground mb-6">
            O sono de qualidade é a base para uma vida saudável e produtiva. Descubra como nosso produto pode transformar suas noites.
        </p>
        <ul className="space-y-3 mb-8">
            {sleepNotes.map((note, index) => (
                <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">{note}</span>
                </li>
            ))}
        </ul>
        <div className="flex flex-wrap gap-4">
          {topics.map((topic) => (
            <Link href={topic.href} key={topic.name} passHref>
              <Button variant="outline">
                {topic.name}
              </Button>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
