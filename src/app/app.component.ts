import { Component } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { ProdutosComponent } from './components/produtos/produtos.component';
import { BeneficiosComponent } from './components/beneficios/beneficios.component';
import { PrecosComponent } from './components/precos/precos.component';
import { DepoimentosComponent } from './components/depoimentos/depoimentos.component';
import { CtaComponent } from './components/cta/cta.component';
import { FooterComponent } from './components/footer/footer.component';
import { WhatsAppFloatComponent } from './components/whatsapp-float/whatsapp-float.component';
import { ScrollProgressComponent } from './components/scroll-progress/scroll-progress.component';
import { BackToTopComponent } from './components/back-to-top/back-to-top.component';
import { ClientesComponent } from './components/clientes/clientes.component';
import { ContactFormComponent } from './components/contact-form/contact-form.component';
import { StructuredDataComponent } from './components/structured-data/structured-data.component';
import { FaqComponent } from './components/faq/faq.component';
import { ComparacaoComponent } from './components/comparacao/comparacao.component';
import { ToastComponent } from './components/toast/toast.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    CommonModule,
    HeaderComponent,
    HeroComponent,
    ProdutosComponent,
    BeneficiosComponent,
    PrecosComponent,
    DepoimentosComponent,
    CtaComponent,
    FooterComponent,
    WhatsAppFloatComponent,
    ScrollProgressComponent,
    BackToTopComponent,
    ClientesComponent,
    ContactFormComponent,
    StructuredDataComponent,
    FaqComponent,
    ComparacaoComponent,
    ToastComponent
  ],
  template: `
    <app-structured-data></app-structured-data>
    <app-scroll-progress></app-scroll-progress>
    <router-outlet></router-outlet>
    <div *ngIf="showHomePage" id="main-content">
      <app-header></app-header>
      <app-hero></app-hero>
      <app-produtos></app-produtos>
      <app-beneficios></app-beneficios>
      <app-clientes></app-clientes>
      <app-precos></app-precos>
      <app-comparacao></app-comparacao>
      <app-depoimentos></app-depoimentos>
      <app-faq></app-faq>
      <app-cta></app-cta>
      <app-contact-form></app-contact-form>
      <app-footer></app-footer>
    </div>
    <app-toast></app-toast>
    <app-whatsapp-float></app-whatsapp-float>
    <app-back-to-top></app-back-to-top>
  `,
  styles: []
})
export class AppComponent {
  title = 'Quick AI';
  showHomePage = true;

  constructor(private router: Router) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.showHomePage = !event.url.includes('/produto/');
      }
    });
    
    // Verificar rota inicial
    const currentUrl = this.router.url;
    this.showHomePage = !currentUrl.includes('/produto/');
  }
}

