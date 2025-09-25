import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { User } from "lucide-react";

const testimonials = [
  {
    name: "Joana S.",
    quote:
      "Depois de anos de insônia, finalmente encontrei uma solução que funciona. Durmo a noite toda e acordo com uma energia que não sentia há muito tempo.",
    image: PlaceHolderImages.find((img) => img.id === "testimonial-1"),
  },
  {
    name: "Marcos P.",
    quote:
      "Estava cético, mas o resultado foi incrível desde a primeira semana. Meu estresse diminuiu e minha produtividade no trabalho aumentou.",
    image: PlaceHolderImages.find((img) => img.id === "testimonial-2"),
  },
  {
    name: "Cláudia M.",
    quote:
      "Produto maravilhoso e natural. Me sinto mais disposta e feliz durante o dia. Recomendo para todos que sofrem com noites mal dormidas.",
    image: PlaceHolderImages.find((img) => img.id === "testimonial-3"),
  },
];

export default function Testimonials() {
  return (
    <section className="w-full animate-fade-in-down">
      <h2 className="font-headline text-3xl font-bold text-center mb-8">
        Resultados que Falam por Si
      </h2>
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {testimonials.map((testimonial, index) => (
            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
              <div className="p-1 h-full">
                <Card className="h-full flex flex-col justify-between shadow-lg hover:shadow-xl transition-shadow duration-300 bg-card">
                  <CardContent className="flex flex-col items-center text-center p-6 space-y-4 flex-grow">
                    <Avatar className="w-20 h-20 border-2 border-primary">
                      {testimonial.image && (
                        <Image
                          src={testimonial.image.imageUrl}
                          alt={testimonial.name}
                          width={80}
                          height={80}
                          data-ai-hint={testimonial.image.imageHint}
                          className="rounded-full"
                        />
                      )}
                       <AvatarFallback>
                        <User className="w-10 h-10 text-muted-foreground" />
                      </AvatarFallback>
                    </Avatar>
                    <blockquote className="text-base text-muted-foreground italic flex-grow">
                      "{testimonial.quote}"
                    </blockquote>
                    <p className="font-bold text-foreground pt-4">
                      - {testimonial.name}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="ml-8" />
        <CarouselNext className="mr-8" />
      </Carousel>
    </section>
  );
}
