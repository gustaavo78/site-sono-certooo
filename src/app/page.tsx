import Hero from "@/components/sections/Hero";
import ProductSection from "@/components/sections/ProductSection";
import Maleficios from "@/components/sections/Maleficios";
import InfoAccordion from "@/components/sections/InfoAccordion";
import Testimonials from "@/components/sections/Testimonials";
import Guarantee from "@/components/sections/Guarantee";
import SpecialOffer from "@/components/sections/SpecialOffer";
import { Separator } from "@/components/ui/separator";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen w-full">
      <div className="w-full max-w-4xl mx-auto px-4 pt-6 pb-16 sm:px-6 lg:px-8 space-y-12 sm:space-y-16 lg:space-y-20">
        <Hero />
        <ProductSection />
        <section id="riscos">
          <Maleficios />
        </section>
        <Separator />
        <section id="beneficios">
          <InfoAccordion />
        </section>
        <Separator />
        <section id="depoimentos">
          <Testimonials />
        </section>
        <section id="garantia">
          <Guarantee />
        </section>
        <Separator />
        <section id="oferta">
          <SpecialOffer />
        </section>
      </div>
      <Footer />
    </main>
  );
}
