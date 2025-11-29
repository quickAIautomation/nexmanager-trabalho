import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IntersectionObserverDirective } from '../../directives/intersection-observer.directive';

interface Feature {
  name: string;
  quickMed: boolean | string;
  quickAuto: boolean | string;
  quickBeauty: boolean | string;
}

@Component({
  selector: 'app-comparacao',
  standalone: true,
  imports: [CommonModule, IntersectionObserverDirective],
  templateUrl: './comparacao.component.html',
  styleUrls: ['./comparacao.component.css']
})
export class ComparacaoComponent {
  features: Feature[] = [
    { name: 'Atendimento via WhatsApp 24/7', quickMed: true, quickAuto: true, quickBeauty: true },
    { name: 'Agendamento Inteligente', quickMed: true, quickAuto: true, quickBeauty: true },
    { name: 'IA Conversacional Avançada', quickMed: true, quickAuto: true, quickBeauty: true },
    { name: 'Integração com Sistemas Existentes', quickMed: true, quickAuto: true, quickBeauty: true },
    { name: 'Conformidade LGPD', quickMed: true, quickAuto: true, quickBeauty: true },
    { name: 'Prontuário Eletrônico', quickMed: true, quickAuto: false, quickBeauty: false },
    { name: 'Triagem Automatizada', quickMed: true, quickAuto: false, quickBeauty: false },
    { name: 'Análise de Imagens Médicas', quickMed: true, quickAuto: false, quickBeauty: false },
    { name: 'Gestão de Estoque', quickMed: false, quickAuto: true, quickBeauty: false },
    { name: 'Automação Industrial', quickMed: false, quickAuto: true, quickBeauty: false },
    { name: 'Agendamento de Serviços', quickMed: false, quickAuto: false, quickBeauty: true },
    { name: 'Gestão de Clientes', quickMed: false, quickAuto: false, quickBeauty: true },
    { name: 'Catálogo de Produtos', quickMed: true, quickAuto: true, quickBeauty: true }
  ];

  constructor(private router: Router) {}

  goToProduto(id: string): void {
    this.router.navigate(['/produto', id]);
  }

  scrollToContact(event: Event): void {
    event.preventDefault();
    const element = document.getElementById('contato-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  getIcon(value: boolean | string): string {
    if (value === true) {
      return 'fa-check';
    } else if (value === false) {
      return 'fa-times';
    }
    return 'fa-minus';
  }

  getIconClass(value: boolean | string): string {
    if (value === true) {
      return 'icon-check';
    } else if (value === false) {
      return 'icon-times';
    }
    return 'icon-minus';
  }
}

