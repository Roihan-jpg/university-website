import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const adminRoutes: Routes = [
  // ============================
  // 1. LOGIN ROUTE (Tanpa Guard)
  // ============================
  {
    path: 'login',
    loadComponent: () =>
      import('./components/admin-login/admin-login.component')
        .then(m => m.AdminLoginComponent)
  },

  // ======================================
  // 2. PROTECTED ROUTE (ADMIN LAYOUT)
  // ======================================
  {
    path: '',
    loadComponent: () =>
      import('./components/admin-layout/admin-layout.component')
        .then(m => m.AdminLayoutComponent),
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./components/admin-dashboard/admin-dashboard.component')
            .then(m => m.AdminDashboardComponent)
      },
      {
        path: 'programs',
        loadComponent: () =>
          import('./components/admin-programs/admin-programs.component')
            .then(m => m.AdminProgramsComponent)
      },
      {
        path: 'career-prospects',
        loadComponent: () =>
          import('./components/admin-career-prospects/admin-career-prospects.component')
            .then(m => m.AdminCareerProspectsComponent)
      },
      {
        path: 'partners',
        loadComponent: () =>
          import('./components/admin-partners/admin-partners.component')
            .then(m => m.AdminPartnersComponent)
      },
      {
        path: 'news',
        loadComponent: () =>
          import('./components/admin-news/admin-news.component')
            .then(m => m.AdminNewsComponent)
      }
    ]
  }
];

export default adminRoutes;

