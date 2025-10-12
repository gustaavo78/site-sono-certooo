import Link from "next/link";
import Image from "next/image";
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
  return (
    <section className="animate-fade-in-down grid md:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
      <div className="order-2 md:order-1">
        <h2 className="font-headline text-2xl sm:text-3xl font-bold text-foreground mb-3 sm:mb-4">
            A Chave para Noites Revigorantes
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
            O sono de qualidade é a base para uma vida saudável e produtiva. Descubra como nosso programa virtual pode transformar suas noites.
        </p>
        <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
            {sleepNotes.map((note, index) => (
                <li key={index} className="flex items-start gap-2 sm:gap-3 animate-fade-in-down" style={{ animationDelay: `${index * 100}ms` }}>
                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-primary mt-0.5 sm:mt-1 flex-shrink-0" />
                    <span className="text-sm sm:text-base text-muted-foreground">{note}</span>
                </li>
            ))}
        </ul>
        <div className="flex flex-wrap gap-2 sm:gap-3 lg:gap-4 items-center justify-center md:justify-start">
          {topics.map((topic, index) => (
            <Link href={topic.href} key={topic.name} passHref>
              <Button variant="outline" size="sm" className="animate-fade-in-down transition-transform duration-300 hover:scale-105 text-xs sm:text-sm" style={{ animationDelay: `${(sleepNotes.length + index) * 100}ms` }}>
                <topic.icon className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                {topic.name}
              </Button>
            </Link>
          ))}
        </div>
      </div>
      <div className="text-center order-1 md:order-2">
        <Image
            src="https://i.imgur.com/7I12Bay.png"
            alt="A Chave para Noites Revigorantes"
            width={500}
            height={500}
            className="rounded-lg shadow-2xl mx-auto w-full h-auto"
            data-ai-hint="product presentation - key to restful nights"
        />
      </div>
    </section>
  );
}
