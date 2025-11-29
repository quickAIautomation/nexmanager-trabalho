import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IntersectionObserverDirective } from '../../directives/intersection-observer.directive';

interface Depoimento {
  texto: string;
  nome: string;
  cargo: string;
  empresa: string;
  avatar: string;
}

@Component({
  selector: 'app-depoimentos',
  standalone: true,
  imports: [CommonModule, IntersectionObserverDirective],
  templateUrl: './depoimentos.component.html',
  styleUrls: ['./depoimentos.component.css']
})
export class DepoimentosComponent {
  depoimentos: Depoimento[] = [
    {
      texto: 'A implementação do chatbot reduziu nosso tempo de resposta em 80% e aumentou a satisfação dos clientes significativamente.',
      nome: 'Maria Costa',
      cargo: 'CEO',
      empresa: 'TechStart',
      avatar: 'MC'
    },
    {
      texto: 'A análise preditiva nos ajudou a otimizar nosso estoque e reduzir custos em 35%. ROI impressionante!',
      nome: 'João Silva',
      cargo: 'Diretor de Operações',
      empresa: 'RetailPlus',
      avatar: 'JS'
    },
    {
      texto: 'A geração de conteúdo automatizou nossa produção de marketing. Agora criamos 10x mais conteúdo com a mesma equipe.',
      nome: 'Ana Santos',
      cargo: 'CMO',
      empresa: 'Digital Agency',
      avatar: 'AS'
    }
  ];
}

