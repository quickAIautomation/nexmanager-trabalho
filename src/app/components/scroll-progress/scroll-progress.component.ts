import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-scroll-progress',
  standalone: true,
  imports: [CommonModule],
  template: '<div class="scroll-progress-bar" [style.width.%]="scrollProgress"></div>',
  styles: [`
    .scroll-progress-bar {
      position: fixed;
      top: 0;
      left: 0;
      height: 3px;
      background: var(--primary-color);
      z-index: 10000;
      transition: width 0.1s ease-out;
    }
  `]
})
export class ScrollProgressComponent implements OnInit, OnDestroy {
  scrollProgress = 0;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    this.scrollProgress = Math.min(scrolled, 100);
  }

  ngOnInit() {
    this.onWindowScroll();
  }

  ngOnDestroy() {}
}

