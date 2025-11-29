import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FooterComponent } from '../../components/footer/footer.component';
import { BreadcrumbsComponent } from '../../components/breadcrumbs/breadcrumbs.component';
import { ScrollProgressComponent } from '../../components/scroll-progress/scroll-progress.component';
import { BackToTopComponent } from '../../components/back-to-top/back-to-top.component';

interface Feedback {
  nome: string;
  empresa: string;
  texto: string;
  avaliacao: number;
}

interface ConversaImagem {
  titulo: string;
  imagem: string;
  descricao: string;
}

@Component({
  selector: 'app-produto',
  standalone: true,
  imports: [
    CommonModule, 
    RouterModule, 
    FooterComponent,
    BreadcrumbsComponent,
    ScrollProgressComponent,
    BackToTopComponent
  ],
  templateUrl: './produto.component.html',
  styleUrls: ['./produto.component.css']
})
export class ProdutoComponent implements OnInit {
  produtoId: string = '';
  produto: any = null;

  produtos: any = {
    'quick-med': {
      id: 'quick-med',
      nome: 'Quick Med',
      iconClass: 'fa-solid fa-stethoscope',
      titulo: 'Quick Med - Automação Inteligente para Saúde',
      descricao: 'Solução completa de automação para clínicas, hospitais e profissionais da saúde. Transforme o atendimento com IA especializada que realiza agendamentos, gerencia prontuários e oferece suporte 24/7.',
      descricaoCompleta: `
        <p>O <strong>Quick Med</strong> é uma plataforma de automação inteligente desenvolvida especificamente para o setor de saúde. Nossa solução utiliza inteligência artificial avançada para otimizar processos e melhorar a experiência tanto dos profissionais quanto dos pacientes.</p>
        
        <p>Com atendimento via WhatsApp 24/7, agendamento inteligente, gestão de prontuários eletrônicos e triagem automatizada, o Quick Med transforma a forma como sua instituição de saúde atende e gerencia pacientes.</p>
      `,
      features: [
        'Atendimento via WhatsApp com IA especializada',
        'Agendamento e reagendamento de consultas',
        'Cadastro e consulta de pacientes',
        'Análise de imagens e transcrição de áudio'
      ]
    },
    'quick-auto': {
      id: 'quick-auto',
      nome: 'Quick AUTO',
      iconClass: 'fa-solid fa-car',
      titulo: 'Quick AUTO - Automação para Concessionárias',
      descricao: 'Soluções de automação para concessionárias e empresas. Atendimento inteligente que consulta catálogos, agenda test drives e identifica clientes potenciais.',
      descricaoCompleta: `
        <p>O <strong>Quick AUTO</strong> é uma plataforma de automação inteligente desenvolvida especificamente para concessionárias e empresas do setor automotivo. Nossa solução utiliza inteligência artificial avançada para transformar o atendimento e aumentar as vendas.</p>
        
        <p>Com consulta de catálogo inteligente, agendamento de test drives, gestão de financiamentos e triagem de clientes potenciais, o Quick AUTO revoluciona a forma como sua concessionária atende e converte clientes.</p>
      `,
      features: [
        'Consulta de catálogo e produtos',
        'Agendamento de test drives e serviços',
        'Triagem inteligente de clientes potenciais',
        'Análise de imagens e transcrição de áudio',
        'Follow-up automático em múltiplos horários'
      ]
    },
    'quick-beauty': {
      id: 'quick-beauty',
      nome: 'Quick Beauty',
      iconClass: 'fa-solid fa-spa',
      titulo: 'Quick Beauty - Automação para Beleza e Estética',
      descricao: 'Automação especializada para salões, clínicas de estética e spas. Atendimento humanizado com agendamento inteligente e gestão completa de clientes.',
      descricaoCompleta: `
        <p>O <strong>Quick Beauty</strong> é uma plataforma de automação inteligente desenvolvida especialmente para salões de beleza, clínicas de estética e spas. Nossa solução utiliza inteligência artificial para transformar o atendimento e aumentar a fidelização dos seus clientes.</p>
        
        <p>Com atendimento humanizado via WhatsApp, agendamento inteligente, consulta de valores e gestão completa de carteira de clientes, o Quick Beauty eleva a experiência do seu negócio de beleza e estética.</p>
      `,
      features: [
        'Atendimento humanizado via WhatsApp',
        'Agendamento e gestão de procedimentos',
        'Consulta de valores e informações',
        'Envio automático de e-books e vídeos',
        'Cadastro e gestão de carteira de clientes'
      ]
    }
  };

  feedbacks: Feedback[] = [];
  conversasImagens: ConversaImagem[] = [];

  whatsappNumber = '5544991569003';
  whatsappMessage = 'Olá! Gostaria de saber mais sobre o ';

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.produtoId = params['id'];
      this.produto = this.produtos[this.produtoId];
      
      if (!this.produto) {
        this.router.navigate(['/']);
        return;
      }

      this.loadFeedbacks();
      this.loadConversasImagens();
      this.whatsappMessage = `Olá! Gostaria de saber mais sobre o ${this.produto.nome}.`;
    });
  }

  loadFeedbacks() {
    // Feedbacks de exemplo - você pode substituir por dados reais de uma API
    this.feedbacks = [
      {
        nome: 'Dr. Carlos Silva',
        empresa: 'Clínica Saúde Total',
        texto: 'O Quick Med transformou nosso atendimento! Reduzimos o tempo de resposta em 70% e nossos pacientes estão muito mais satisfeitos.',
        avaliacao: 5
      },
      {
        nome: 'Maria Santos',
        empresa: 'Hospital Regional',
        texto: 'A automação de agendamentos facilitou muito nossa rotina. O sistema é intuitivo e a IA realmente entende o que os pacientes precisam.',
        avaliacao: 5
      },
        {
          nome: 'João Oliveira',
          empresa: 'Consultório Médico',
          texto: 'Excelente investimento! O sistema de agendamento automatizado aumentou significativamente o comparecimento às consultas.',
          avaliacao: 5
        }
    ];

    // Ajustar feedbacks baseado no produto
    if (this.produtoId === 'quick-auto') {
      this.feedbacks = [
        {
          nome: 'Roberto Mendes',
          empresa: 'Auto Center Premium',
          texto: 'O Quick AUTO aumentou nossas vendas em 40%! A triagem inteligente nos ajuda a focar nos clientes certos.',
          avaliacao: 5
        },
        {
          nome: 'Ana Paula',
          empresa: 'Concessionária Speed',
          texto: 'Atendimento 24/7 mudou tudo! Agora não perdemos nenhuma oportunidade, mesmo fora do horário comercial.',
          avaliacao: 5
        }
      ];
    } else if (this.produtoId === 'quick-beauty') {
      this.feedbacks = [
        {
          nome: 'Patricia Lima',
          empresa: 'Salão Glamour',
          texto: 'Nossos clientes adoram o atendimento! O Quick Beauty é tão natural que muitos nem percebem que é uma IA.',
          avaliacao: 5
        },
        {
          nome: 'Fernanda Costa',
          empresa: 'Clínica Estética Bella',
          texto: 'Reduzimos faltas em 80% com os lembretes automáticos. A gestão de carteira também é incrível!',
          avaliacao: 5
        }
      ];
    }
  }

  loadConversasImagens() {
    // Imagens de conversas de exemplo - você pode substituir por URLs reais
    if (this.produtoId === 'quick-med') {
      this.conversasImagens = [
        {
          titulo: 'Agendamento Automático',
          imagem: 'https://via.placeholder.com/400x600/1a5f3f/ffffff?text=Conversa+IA+1',
          descricao: 'Exemplo de conversa onde a IA agenda uma consulta de forma natural e eficiente.'
        },
        {
          titulo: 'Consulta de Informações',
          imagem: 'https://via.placeholder.com/400x600/1a5f3f/ffffff?text=Conversa+IA+2',
          descricao: 'Cliente recebendo informações detalhadas sobre procedimentos disponíveis.'
        },
        {
          titulo: 'Triagem Inteligente',
          imagem: 'https://via.placeholder.com/400x600/1a5f3f/ffffff?text=Conversa+IA+3',
          descricao: 'Sistema realizando triagem inicial e direcionando o paciente adequadamente.'
        }
      ];
    } else if (this.produtoId === 'quick-auto') {
      this.conversasImagens = [
        {
          titulo: 'Consulta de Catálogo',
          imagem: 'https://via.placeholder.com/400x600/1a5f3f/ffffff?text=Conversa+IA+1',
          descricao: 'Cliente consultando veículos disponíveis com filtros inteligentes.'
        },
        {
          titulo: 'Agendamento de Test Drive',
          imagem: 'https://via.placeholder.com/400x600/1a5f3f/ffffff?text=Conversa+IA+2',
          descricao: 'Agendamento automático de test drive com confirmação.'
        },
        {
          titulo: 'Follow-up Personalizado',
          imagem: 'https://via.placeholder.com/400x600/1a5f3f/ffffff?text=Conversa+IA+3',
          descricao: 'Mensagem de acompanhamento automático após o atendimento.'
        }
      ];
    } else {
      this.conversasImagens = [
        {
          titulo: 'Agendamento de Procedimento',
          imagem: 'https://via.placeholder.com/400x600/1a5f3f/ffffff?text=Conversa+IA+1',
          descricao: 'Cliente agendando procedimento estético de forma natural.'
        },
        {
          titulo: 'Consulta de Valores',
          imagem: 'https://via.placeholder.com/400x600/1a5f3f/ffffff?text=Conversa+IA+2',
          descricao: 'Informações sobre valores e pacotes disponíveis.'
        },
        {
          titulo: 'Atendimento Humanizado',
          imagem: 'https://via.placeholder.com/400x600/1a5f3f/ffffff?text=Conversa+IA+3',
          descricao: 'Exemplo de conversa natural e empática com o cliente.'
        }
      ];
    }
  }

  openWhatsApp() {
    const message = encodeURIComponent(this.whatsappMessage);
    const url = `https://wa.me/${this.whatsappNumber}?text=${message}`;
    window.open(url, '_blank');
  }

  voltar() {
    this.router.navigate(['/']);
  }

  scrollToFeatures() {
    const element = document.getElementById('features');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}

