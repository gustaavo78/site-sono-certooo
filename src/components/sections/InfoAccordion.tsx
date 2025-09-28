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
  Sparkles,
  Users,
} from "lucide-react";

const benefits = [
  {
    icon: Sparkles,
    title: "Benefícios Imediatos",
    content:
      "Desde o primeiro dia, nosso programa atua para melhorar a qualidade do seu sono. O método de ação rápida foi desenvolvido para proporcionar um descanso mais profundo e eficaz, permitindo que você acorde sentindo-se renovado e com mais energia. Sinta o impacto positivo no seu bem-estar de forma imediata.",
  },
  {
    icon: Award,
    title: "Por que é Diferente",
    content:
      "O que nos torna únicos é nosso método exclusivo, cuidadosamente desenvolvido para garantir um sono verdadeiramente reparador. Diferente de outras soluções, nosso programa não cria dependência e foca na raiz do problema, promovendo um ciclo de sono natural e saudável. É a escolha superior para quem busca resultados duradouros.",
  },
  {
    icon: BookOpenCheck,
    title: "Como Funciona",
    content:
      "Nosso programa age em harmonia com sua mente e corpo, ensinando técnicas para regular os gatilhos responsáveis pelo relaxamento e pelo sono. O conteúdo estimula hábitos saudáveis e acalma o sistema nervoso, facilitando o adormecer e a permanência em um sono profundo. Com a prática contínua, você notará benefícios de longo prazo na sua disposição e saúde geral.",
  },
  {
    icon: Clock,
    title: "Como Incorporar na Rotina",
    content:
      "Para obter os melhores resultados, recomendamos dedicar alguns minutos ao programa antes de deitar. Crie um ritual relaxante: diminua as luzes, evite telas e siga as técnicas ensinadas para se preparar para uma noite de descanso. A consistência é a chave para regular seu ciclo de sono e maximizar os benefícios.",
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
        content: "Não. Tudo o que você precisa é de um dispositivo com acesso à internet, como um computador, tablet ou smartphone. Nosso programa é 100% digital и foi projetado para ser acessível de onde você estiver.",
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
