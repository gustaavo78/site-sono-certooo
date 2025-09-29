import { Gift, Handshake, Medal, MessageSquareQuote, Skull } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import AnimatedSheepLogo from "../AnimatedSheepLogo";

const navLinks = [
  { name: "Riscos", href: "#riscos", icon: Skull },
  { name: "Benefícios", href: "#beneficios", icon: Medal },
  { name: "Depoimentos", href: "#depoimentos", icon: MessageSquareQuote },
  { name: "Garantia", href: "#garantia", icon: Handshake },
  { name: "Oferta", href: "#oferta", icon: Gift },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        <div className="mr-4 flex items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <AnimatedSheepLogo className="h-8 w-8 text-primary" />
            <span className="hidden font-bold sm:inline-block font-headline text-foreground">
              Sono Certo
            </span>
          </Link>
        </div>
        <nav className="hidden md:flex items-center gap-4">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} passHref>
               <Button variant="ghost" className="text-sm font-medium text-muted-foreground hover:text-primary">
                <link.icon className="mr-2 h-4 w-4" />
                {link.name}
              </Button>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
