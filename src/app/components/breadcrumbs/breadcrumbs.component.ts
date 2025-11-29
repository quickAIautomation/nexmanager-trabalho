import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

interface Breadcrumb {
  label: string;
  url?: string;
}

@Component({
  selector: 'app-breadcrumbs',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './breadcrumbs.component.html',
  styleUrls: ['./breadcrumbs.component.css']
})
export class BreadcrumbsComponent implements OnInit {
  breadcrumbs: Breadcrumb[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.router.events.subscribe(() => {
      this.buildBreadcrumbs();
    });
    this.buildBreadcrumbs();
  }

  buildBreadcrumbs() {
    const url = this.router.url;
    
    if (url.includes('/produto/')) {
      const produtoId = url.split('/produto/')[1];
      const produtoNames: { [key: string]: string } = {
        'quick-med': 'Quick Med',
        'quick-auto': 'Quick AUTO',
        'quick-beauty': 'Quick Beauty'
      };
      
      this.breadcrumbs = [
        { label: 'Início', url: '/' },
        { label: 'Produtos', url: '/#produtos' },
        { label: produtoNames[produtoId] || 'Produto' }
      ];
    } else {
      this.breadcrumbs = [
        { label: 'Início' }
      ];
    }
  }
}

