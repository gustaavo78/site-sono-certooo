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
                <Card className="h-full flex flex-col justify-between shadow-lg hover:shadow-primary/20 transition-all duration-300 bg-card border border-border/20">
                  {testimonial.image && (
                      <CardContent className="p-0">
                        <Image
                          src={testimonial.image.imageUrl}
                          alt={`Depoimento de ${testimonial.name}`}
                          width={400}
                          height={400}
                          data-ai-hint={testimonial.image.imageHint}
                          className="rounded-t-lg object-cover w-full h-48"
                        />
                      </CardContent>
                  )}
                  <CardHeader>
                    <div className="flex justify-between items-center">
                        <CardTitle className="font-headline text-xl">{testimonial.name}</CardTitle>
                        <div className="flex text-primary">
                            {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                        </div>
                    </div>
                    <CardDescription className="text-muted-foreground pt-2 text-base">"{testimonial.quote}"</CardDescription>
                  </CardHeader>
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
