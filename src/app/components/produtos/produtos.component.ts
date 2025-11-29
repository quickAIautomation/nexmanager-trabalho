import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { IntersectionObserverDirective } from '../../directives/intersection-observer.directive';

interface Produto {
  id: string;
  iconClass: string;
  title: string;
  description: string;
  features: string[];
}

@Component({
  selector: 'app-produtos',
  standalone: true,
  imports: [CommonModule, RouterModule, IntersectionObserverDirective],
  templateUrl: './produtos.component.html',
  styleUrls: ['./produtos.component.css']
})
export class ProdutosComponent {
  constructor(private router: Router) {}

  produtos: Produto[] = [
    {
      id: 'quick-med',
      iconClass: 'fa-solid fa-stethoscope',
      title: 'Quick Med',
      description: 'Automação inteligente para clínicas, hospitais e profissionais da saúde. Atendimento via WhatsApp com IA que realiza agendamentos, cadastro de pacientes e consulta de procedimentos.',
      features: [
        'Atendimento via WhatsApp com IA especializada',
        'Agendamento e reagendamento de consultas',
        'Cadastro e consulta de pacientes',
        'Análise de imagens e transcrição de áudio'
      ]
    },
    {
      id: 'quick-auto',
      iconClass: 'fa-solid fa-car',
      title: 'Quick AUTO',
      description: 'Soluções de automação para concessionárias e empresas. Atendimento inteligente que consulta catálogos, agenda test drives, gerencia financiamentos e identifica clientes potenciais com análise avançada.',
      features: [
        'Consulta de catálogo e produtos',
        'Agendamento de test drives e serviços',
        'Triagem inteligente de clientes potenciais',
        'Análise de imagens e transcrição de áudio',
        'Follow-up automático em múltiplos horários'
      ]
    },
    {
      id: 'quick-beauty',
      iconClass: 'fa-solid fa-spa',
      title: 'Quick Beauty',
      description: 'Automação especializada para salões, clínicas de estética e spas. Atendimento humanizado via WhatsApp com agendamento, consulta de valores, envio de materiais informativos e gestão completa de clientes.',
      features: [
        'Atendimento humanizado via WhatsApp',
        'Agendamento e gestão de procedimentos',
        'Consulta de valores e informações',
        'Envio automático de e-books e vídeos',
        'Cadastro e gestão de carteira de clientes'
      ]
    }
  ];

  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  goToProduto(produtoId: string) {
    this.router.navigate(['/produto', produtoId]);
    
    // Track event
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'product_view', {
        'event_category': 'engagement',
        'event_label': produtoId
      });
    }
  }
}

