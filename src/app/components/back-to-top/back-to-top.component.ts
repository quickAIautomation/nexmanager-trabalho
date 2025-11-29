import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-back-to-top',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './back-to-top.component.html',
  styleUrls: ['./back-to-top.component.css']
})
export class BackToTopComponent implements OnInit {
  showButton = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.showButton = window.scrollY > 300;
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Track event
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'back_to_top_click', {
        'event_category': 'navigation'
      });
    }
  }

  ngOnInit() {
    this.onWindowScroll();
  }
}

