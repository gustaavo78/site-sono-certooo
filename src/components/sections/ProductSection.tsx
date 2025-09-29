import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Gift, Handshake, Medal, MessageSquareQuote, Skull } from "lucide-react";

const topics = [
  { name: "Riscos", href: "#riscos", icon: Skull },
  { name: "Benefícios", href: "#beneficios", icon: Medal },
  { name: "Depoimentos", href: "#depoimentos", icon: MessageSquareQuote },
  { name: "Garantia", href: "#garantia", icon: Handshake },
  { name: "Oferta Especial", href: "#oferta", icon: Gift },
];

const sleepNotes = [
    "Melhore a memória e o aprendizado.",
    "Fortaleça o sistema imunológico.",
    "Reduza o estresse e melhore o humor.",
    "Acesse um programa guiado e eficaz.",
    "Aumente sua energia e disposição diária."
]

export default function ProductSection() {
  const productImage = PlaceHolderImages.find((img) => img.id === "product-image");
  const productImage2 = PlaceHolderImages.find((img) => img.id === "product-image-2");

  return (
    <section className="animate-fade-in-down grid md:grid-cols-2 gap-12 items-center">
      <div className="flex flex-col items-center gap-4">
          {productImage && (
              <Image
                src={productImage.imageUrl}
                alt={productImage.description}
                width={500}
                height={625}
                className="rounded-lg animate-fade-in-down shadow-2xl"
                data-ai-hint={productImage.imageHint}
              />
          )}
           {productImage2 && (
              <Image
                src={productImage2.imageUrl}
                alt={productImage2.description}
                width={500}
                height={625}
                className="rounded-lg animate-fade-in-down shadow-2xl"
                data-ai-hint={productImage2.imageHint}
              />
          )}
        </div>
      <div className="text-left">
        <h2 className="font-headline text-3xl font-bold text-foreground mb-4">
            A Chave para Noites Revigorantes
        </h2>
        <p className="text-muted-foreground mb-6">
            O sono de qualidade é a base para uma vida saudável e produtiva. Descubra como nosso programa virtual pode transformar suas noites.
        </p>
        <ul className="space-y-3 mb-8">
            {sleepNotes.map((note, index) => (
                <li key={index} className="flex items-start gap-3 animate-fade-in-down" style={{ animationDelay: `${index * 100}ms` }}>
                    <CheckCircle2 className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">{note}</span>
                </li>
            ))}
        </ul>
        <div className="flex flex-wrap gap-4">
          {topics.map((topic, index) => (
            <Link href={topic.href} key={topic.name} passHref>
              <Button variant="outline" className="animate-fade-in-down transition-transform duration-300 hover:scale-105" style={{ animationDelay: `${(sleepNotes.length + index) * 100}ms` }}>
                <topic.icon className="mr-2 h-5 w-5" />
                {topic.name}
              </Button>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
