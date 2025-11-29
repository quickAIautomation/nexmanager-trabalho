import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MobileMenuComponent } from '../mobile-menu/mobile-menu.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, MobileMenuComponent],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      
      // Track event
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'navigation_click', {
          'event_category': 'navigation',
          'event_label': sectionId
        });
      }
    }
  }
}

