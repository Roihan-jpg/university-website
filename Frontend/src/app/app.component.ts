// src/app/app.component.ts
import { Component } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { NotificationComponent } from './components/notification/notification.component';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet, 
    HeaderComponent, 
    FooterComponent, 
    NotificationComponent
  ],
  template: `
    <div class="min-h-screen bg-white">
      <!-- Notification tetap muncul di semua halaman -->
      <app-notification></app-notification>
      
      <!-- Header hanya muncul jika BUKAN di halaman admin -->
      <app-header *ngIf="!isAdminRoute"></app-header>
      
      <main>
        <router-outlet></router-outlet>
      </main>
      
      <!-- Footer hanya muncul jika BUKAN di halaman admin -->
      <app-footer *ngIf="!isAdminRoute"></app-footer>
    </div>
  `,
  styles: []
})
export class AppComponent {
  title = 'university-website';
  isAdminRoute = false;

  constructor(private router: Router) {
    // Subscribe ke perubahan route
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd)
      )
      .subscribe((event: unknown) => {
        // Cek apakah URL saat ini adalah route admin
        this.isAdminRoute = (event as NavigationEnd).url.startsWith('/admin');
      });
  }
}