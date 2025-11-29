import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IntersectionObserverDirective } from '../../directives/intersection-observer.directive';

interface FaqItem {
  question: string;
  answer: string;
  isOpen: boolean;
}

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule, IntersectionObserverDirective],
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.css']
})
export class FaqComponent {
  faqs: FaqItem[] = [
    {
      question: 'Como funciona a automação com IA da Quick AI?',
      answer: 'Nossas soluções utilizam inteligência artificial avançada para automatizar processos de atendimento, agendamento e gestão. A IA aprende com cada interação, melhorando continuamente sua precisão e eficiência.',
      isOpen: false
    },
    {
      question: 'Quanto tempo leva para implementar uma solução?',
      answer: 'O tempo de implementação varia conforme a complexidade e o tipo de automação escolhida. Em média, soluções básicas podem ser implementadas em 1-2 semanas, enquanto soluções mais complexas podem levar de 3-6 semanas. Nossa equipe trabalha de forma ágil para entregar valor rapidamente.',
      isOpen: false
    },
    {
      question: 'Preciso ter conhecimento técnico para usar as soluções?',
      answer: 'Não! Nossas soluções são desenvolvidas para serem intuitivas e fáceis de usar. Oferecemos treinamento completo para sua equipe e suporte contínuo. A interface é amigável e não requer conhecimento técnico avançado.',
      isOpen: false
    },
    {
      question: 'As soluções são compatíveis com sistemas que já uso?',
      answer: 'Sim! Nossas automações são desenvolvidas para se integrar facilmente com os principais sistemas de gestão, ERPs, CRMs e outras ferramentas já utilizadas em seu negócio. Realizamos uma análise prévia para garantir compatibilidade total.',
      isOpen: false
    },
    {
      question: 'Como é garantida a segurança dos dados?',
      answer: 'A segurança é nossa prioridade. Todas as soluções são desenvolvidas em conformidade com a LGPD, utilizam criptografia de ponta a ponta, acesso auditado e seguem os mais altos padrões de segurança da informação. Seus dados estão sempre protegidos.',
      isOpen: false
    },
    {
      question: 'Posso personalizar as soluções para minhas necessidades específicas?',
      answer: 'Absolutamente! Todas as nossas soluções podem ser personalizadas para atender às necessidades específicas do seu negócio. Trabalhamos em conjunto com você para adaptar funcionalidades, integrações e fluxos de trabalho.',
      isOpen: false
    },
    {
      question: 'Qual é o suporte oferecido após a implementação?',
      answer: 'Oferecemos suporte técnico contínuo, atualizações regulares, monitoramento 24/7 e uma equipe dedicada para resolver qualquer dúvida ou problema. Também fornecemos relatórios periódicos de performance e sugestões de melhorias.',
      isOpen: false
    },
    {
      question: 'Como funciona o processo de contratação?',
      answer: 'O processo é simples: entre em contato conosco através do formulário ou WhatsApp, agendamos uma reunião para entender suas necessidades, apresentamos uma proposta personalizada e, após aprovação, iniciamos a implementação. Estamos aqui para ajudar em cada etapa!',
      isOpen: false
    }
  ];

  toggleFaq(index: number): void {
    this.faqs[index].isOpen = !this.faqs[index].isOpen;
    
    // Fechar outras FAQs quando uma é aberta (opcional - comportamento de acordeão)
    // this.faqs.forEach((faq, i) => {
    //   if (i !== index) faq.isOpen = false;
    // });
  }
}

