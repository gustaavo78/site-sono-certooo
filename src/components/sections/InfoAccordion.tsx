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
  Laptop,
  ShieldCheck,
  Sparkles,
  Users,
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
        title: "Como receberei o acesso ao programa?",
        content: "O acesso é imediato após a confirmação da compra. Você receberá um e-mail com um link exclusivo para acessar todo o conteúdo do programa em nossa plataforma online. Sem esperas, comece a transformar suas noites hoje mesmo.",
        icon: Laptop
    },
    {
        title: "Preciso de algum equipamento especial?",
        content: "Não. Tudo o que você precisa é de um dispositivo com acesso à internet, como um computador, tablet ou smartphone. Nosso programa é 100% digital e foi projetado para ser acessível de onde você estiver.",
        icon: HelpCircle
    },
    {
        title: "Por quanto tempo terei acesso ao conteúdo?",
        content: "Você terá acesso vitalício a todo o material do programa, incluindo todas as futuras atualizações. Assista às aulas e utilize as ferramentas no seu próprio ritmo, quantas vezes quiser.",
        icon: Clock
    },
    {
        title: "Existe algum tipo de suporte ou comunidade?",
        content: "Sim! Ao adquirir o programa, você ganha acesso à nossa comunidade exclusiva de membros, onde pode compartilhar experiências e tirar dúvidas. Além disso, nossa equipe de suporte está disponível para ajudar no que for preciso.",
        icon: Users
    },
    {
        title: "Este produto é físico ou virtual?",
        content: "Nosso produto é um programa 100% virtual. Você terá acesso a uma plataforma online com vídeos, guias e ferramentas para melhorar a qualidade do seu sono. Nada será enviado para o seu endereço.",
        icon: Laptop
    }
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
