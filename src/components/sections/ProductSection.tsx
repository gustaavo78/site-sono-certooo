import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { ArrowDownCircle } from "lucide-react";

const topics = [
  { name: "Benefícios", href: "#beneficios" },
  { name: "Depoimentos", href: "#depoimentos" },
  { name: "Garantia", href: "#garantia" },
  { name: "Oferta Especial", href: "#oferta" },
];

export default function ProductSection() {
  const productImage = PlaceHolderImages.find((img) => img.id === "product-image");

  return (
    <section className="text-center animate-fade-in-down flex flex-col items-center">
      {productImage && (
        <div className="mb-8">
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
      <div className="flex flex-wrap justify-center gap-4">
        {topics.map((topic) => (
          <Link href={topic.href} key={topic.name} passHref>
            <Button variant="outline" className="text-lg">
              <ArrowDownCircle className="mr-2" />
              {topic.name}
            </Button>
          </Link>
        ))}
      </div>
    </section>
  );
}
