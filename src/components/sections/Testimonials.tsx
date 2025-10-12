import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Carla",
    quote:
      "Depois de anos de insônia, finalmente encontrei uma solução que funciona. Durmo a noite toda e acordo com uma energia que não sentia há muito tempo.",
    image: PlaceHolderImages.find((img) => img.id === "testimonial-1"),
  },
  {
    name: "Fernando",
    quote:
      "Estava cético, mas o resultado foi incrível desde a primeira semana. Meu estresse diminuiu e minha produtividade no trabalho aumentou.",
    image: PlaceHolderImages.find((img) => img.id === "testimonial-2"),
  },
  {
    name: "Cliente 22#",
    quote:
      "Produto maravilhoso e natural. Me sinto mais disposta e feliz durante o dia. Recomendo para todos que sofrem com noites mal dormidas.",
    image: PlaceHolderImages.find((img) => img.id === "testimonial-3"),
  },
];

export default function Testimonials() {
  return (
    <section className="w-full animate-fade-in-down">
      <h2 className="font-headline text-2xl sm:text-3xl font-bold text-center mb-4 sm:mb-6 lg:mb-8 px-2">
        Resultados que Falam por Si
      </h2>
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2 sm:-ml-4">
          {testimonials.map((testimonial, index) => (
            <CarouselItem key={index} className="pl-2 sm:pl-4 basis-full sm:basis-1/2 lg:basis-1/3">
              <div className="h-full">
                <Card className="h-full flex flex-col justify-start shadow-lg hover:shadow-primary/20 transition-all duration-300 bg-card border border-border/20 overflow-hidden">
                  {testimonial.image && (
                      <Image
                        src={testimonial.image.imageUrl}
                        alt={`Depoimento de ${testimonial.name}`}
                        width={400}
                        height={400}
                        data-ai-hint={testimonial.image.imageHint}
                        className="object-cover w-full h-48 sm:h-64"
                      />
                  )}
                  <CardHeader className="p-4 sm:p-6">
                    <div className="flex justify-between items-center gap-2">
                        <CardTitle className="font-headline text-lg sm:text-xl">{testimonial.name}</CardTitle>
                        <div className="flex text-primary flex-shrink-0">
                            {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 fill-current" />)}
                        </div>
                    </div>
                  </CardHeader>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:flex ml-2 sm:ml-8" />
        <CarouselNext className="hidden sm:flex mr-2 sm:mr-8" />
      </Carousel>
    </section>
  );
}
