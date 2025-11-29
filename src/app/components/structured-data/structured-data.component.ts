import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-structured-data',
  standalone: true,
  imports: [CommonModule],
  template: '',
  styles: []
})
export class StructuredDataComponent implements OnInit {
  constructor(private router: Router) {}

  ngOnInit() {
    this.addStructuredData();
  }

  addStructuredData() {
    const organization = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Quick AI",
      "url": "https://quickai.com.br",
      "logo": "https://quickai.com.br/logo.png",
      "description": "Soluções de automação com inteligência artificial para saúde, concessionárias e beleza",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Maringá",
        "addressRegion": "PR",
        "addressCountry": "BR"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+55-44-99156-9003",
        "contactType": "customer service",
        "email": "quickAI.automation@gmail.com"
      },
      "sameAs": [
        "https://www.linkedin.com/company/quickai",
        "https://www.instagram.com/quickai",
        "https://twitter.com/quickai"
      ]
    };

    const softwareApplication = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "Quick AI Automation",
      "applicationCategory": "BusinessApplication",
      "offers": {
        "@type": "Offer",
        "price": "497",
        "priceCurrency": "BRL"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "ratingCount": "150"
      }
    };

    // Add structured data to page
    const script1 = document.createElement('script');
    script1.type = 'application/ld+json';
    script1.text = JSON.stringify(organization);
    document.head.appendChild(script1);

    const script2 = document.createElement('script');
    script2.type = 'application/ld+json';
    script2.text = JSON.stringify(softwareApplication);
    document.head.appendChild(script2);
  }
}

