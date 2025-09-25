import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Award,
  BookOpenCheck,
  Clock,
  FlaskConical,
  HelpCircle,
  Package,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const benefits = [
  {
    icon: Sparkles,
    title: "Benefícios Imediatos",
    content:
      "Desde a primeira noite, nosso produto atua para melhorar a qualidade do seu sono. A fórmula de ação rápida foi desenvolvida para proporcionar um descanso mais profundo e eficaz, permitindo que você acorde sentindo-se renovado e com mais energia. Sinta o impacto positivo no seu bem-estar de forma imediata.",
  },
  {
    icon: Award,
    title: "Por que é Diferente",
    content:
      "O que nos torna únicos são nossos ingredientes exclusivos, cuidadosamente selecionados para garantir um sono verdadeiramente reparador. Diferente de outras soluções, nosso produto não cria dependência e foca na raiz do problema, promovendo um ciclo de sono natural e saudável. É a escolha superior para quem busca resultados duradouros.",
  },
  {
    icon: FlaskConical,
    title: "Como Funciona",
    content:
      "Nosso produto age em harmonia com o seu corpo, regulando os neurotransmissores responsáveis pelo relaxamento e pelo sono. A fórmula estimula a produção de melatonina e acalma o sistema nervoso, facilitando o adormecer e a permanência em um sono profundo. Com o uso contínuo, você notará benefícios de longo prazo na sua disposição e saúde geral.",
  },
  {
    icon: ShieldCheck,
    title: "É Natural e Seguro?",
    content:
      "Absolutamente. Nosso compromisso é com a sua saúde. O produto é 100% natural, formulado sem componentes artificiais ou químicos que possam causar efeitos colaterais. Ele foi aprovado por especialistas do sono e possui certificações que atestam sua segurança e eficácia, oferecendo uma solução tranquila para suas noites.",
  },
  {
    icon: BookOpenCheck,
    title: "Evidências Científicas",
    content:
      "A eficácia do nosso produto é comprovada por estudos científicos de ponta. Cada componente da fórmula foi pesquisado e validado por sua capacidade de auxiliar no sono. Apresentamos dados transparentes que demonstram como nossa tecnologia inovadora pode transformar suas noites e melhorar sua qualidade de vida.",
  },
  {
    icon: Clock,
    title: "Como Incorporar na Rotina",
    content:
      "Para obter os melhores resultados, recomendamos usar o produto 30 minutos antes de deitar. Crie um ritual relaxante: diminua as luzes, evite telas e prepare-se para uma noite de descanso. A consistência é a chave para regular seu ciclo de sono e maximizar os benefícios.",
  },
];

const faqs = [
    {
        title: "Este produto é físico ou virtual?",
        content: "Nosso produto é um programa 100% virtual e online. Após a compra, você receberá acesso imediato a todo o conteúdo, que pode ser acessado de qualquer dispositivo com conexão à internet.",
        icon: Package
    },
    {
        title: "Por quanto tempo devo usar o produto?",
        content: "Recomendamos o uso contínuo por pelo menos 30 dias para regular seu ciclo de sono. No entanto, muitos usuários relatam benefícios desde a primeira semana. O produto pode ser usado pelo tempo que for necessário para manter a qualidade do seu sono.",
        icon: HelpCircle
    },
    {
        title: "Existem contraindicações?",
        content: "O produto é natural e seguro para a maioria dos adultos. Gestantes, lactantes e pessoas com condições médicas pré-existentes devem consultar um médico antes de iniciar o uso. Não é recomendado para menores de 18 anos.",
        icon: HelpCircle
    },
    {
        title: "O produto causa dependência?",
        content: "Não. Nossa fórmula foi desenvolvida para não causar dependência ou efeitos de 'ressaca' no dia seguinte. Ele age de forma natural para ajudar seu corpo a reencontrar o ritmo de sono ideal.",
        icon: HelpCircle
    },
    {
        title: "Posso tomar com outros medicamentos?",
        content: "Embora seja natural, recomendamos que você converse com seu médico ou farmacêutico antes de combinar nosso produto com outros medicamentos para garantir que não haja interações.",
        icon: HelpCircle
    },
]

export default function InfoAccordion() {
  return (
    <div className="w-full space-y-12 animate-fade-in-down">
      <section>
        <h2 className="font-headline text-3xl font-bold text-center mb-8">
          Descubra os Benefícios
        </h2>
        <Accordion type="single" collapsible className="w-full">
          {benefits.map((item, index) => (
            <AccordionItem value={`item-${index}`} key={index}>
              <AccordionTrigger className="text-lg hover:no-underline">
                <div className="flex items-center gap-4">
                  <item.icon className="h-6 w-6 text-primary" />
                  <span className="font-semibold text-left">{item.title}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground pl-14">
                {item.content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section>
        <h2 className="font-headline text-3xl font-bold text-center mb-8">
          Perguntas Frequentes (FAQ)
        </h2>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((item, index) => (
            <AccordionItem value={`faq-${index}`} key={index}>
              <AccordionTrigger className="text-lg hover:no-underline">
                 <div className="flex items-center gap-4">
                  <item.icon className="h-6 w-6 text-primary" />
                  <span className="font-semibold text-left">{item.title}</span>
                 </div>
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground pl-14">
                {item.content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}
