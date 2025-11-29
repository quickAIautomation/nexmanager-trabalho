import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cta',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cta.component.html',
  styleUrls: ['./cta.component.css']
})
export class CtaComponent {
  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      
      // Track event
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'cta_click', {
          'event_category': 'conversion',
          'event_label': sectionId
        });
      }
    }
  }
}

