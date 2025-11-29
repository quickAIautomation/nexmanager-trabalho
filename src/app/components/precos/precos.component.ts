import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Plano {
  nome: string;
  preco?: number;
  periodo?: string;
  features: string[];
  featured?: boolean;
  buttonText: string;
  customPrice?: string;
}

@Component({
  selector: 'app-precos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './precos.component.html',
  styleUrls: ['./precos.component.css']
})
export class PrecosComponent {
  planos: Plano[] = [
    {
      nome: 'Starter',
      preco: 497,
      periodo: '/mês',
      features: [
        'Até 1.000 requisições/mês',
        '1 produto de IA',
        'Suporte por email',
        'Documentação completa',
        'Atualizações incluídas'
      ],
      buttonText: 'Começar Agora'
    },
    {
      nome: 'Professional',
      preco: 1497,
      periodo: '/mês',
      featured: true,
      features: [
        'Até 10.000 requisições/mês',
        'Todos os produtos de IA',
        'Suporte prioritário',
        'Treinamento incluso',
        'Integrações personalizadas',
        'SLA garantido'
      ],
      buttonText: 'Começar Agora'
    },
    {
      nome: 'Enterprise',
      features: [
        'Requisições ilimitadas',
        'Todos os produtos + customizações',
        'Suporte 24/7 dedicado',
        'Gerente de conta exclusivo',
        'Modelos personalizados',
        'On-premise disponível'
      ],
      buttonText: 'Falar com Vendas',
      customPrice: 'Falar com a empresa'
    }
  ];

  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      
      // Track event
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'pricing_cta_click', {
          'event_category': 'engagement',
          'event_label': sectionId
        });
      }
    }
  }
}

