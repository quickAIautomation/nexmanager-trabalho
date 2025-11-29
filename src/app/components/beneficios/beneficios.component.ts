import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IntersectionObserverDirective } from '../../directives/intersection-observer.directive';

interface Beneficio {
  iconClass: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-beneficios',
  standalone: true,
  imports: [CommonModule, IntersectionObserverDirective],
  templateUrl: './beneficios.component.html',
  styleUrls: ['./beneficios.component.css']
})
export class BeneficiosComponent {
  beneficios: Beneficio[] = [
    {
      iconClass: 'fa-solid fa-bolt',
      title: 'Implementação Rápida',
      description: 'Comece a usar em menos de 24 horas. Sem necessidade de equipe técnica especializada.'
    },
    {
      iconClass: 'fa-solid fa-dollar-sign',
      title: 'ROI Comprovado',
      description: 'Nossos clientes veem retorno sobre investimento em média de 3 meses.'
    },
    {
      iconClass: 'fa-solid fa-lock',
      title: 'Segurança Máxima',
      description: 'Dados protegidos com criptografia de ponta e conformidade com LGPD.'
    },
    {
      iconClass: 'fa-solid fa-chart-line',
      title: 'Escalável',
      description: 'Cresça sem limites. Nossas soluções escalam conforme sua necessidade.'
    },
    {
      iconClass: 'fa-solid fa-graduation-cap',
      title: 'Suporte Dedicado',
      description: 'Equipe especializada disponível para ajudar você a maximizar resultados.'
    },
    {
      iconClass: 'fa-solid fa-arrows-rotate',
      title: 'Atualizações Constantes',
      description: 'Novos recursos e melhorias lançados regularmente, sem custo adicional.'
    }
  ];
}

