// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ProgramsComponent } from './components/programs/programs.component';
import { AdmissionComponent } from './components/admissions/admissions.component';
import { CampusLifeComponent } from './components/campus-life/campus-life.component';
import { NewsEventComponent } from './components/news-events/news-events.component';
import { NewsDetailComponent } from './components/news-events/news-detail/news-detail.component';
import { AboutComponent } from './components/about/about.component';
import { StudentPortalComponent } from './components/student-portal/student-portal.component';
import { ContactComponent } from './components/contact/contact.component';

// Import child components untuk About
import { SejarahComponent } from './components/about/sejarah/sejarah.component';
import { VisiMisiComponent } from './components/about/visi-misi/visi-misi.component';
import { StrukturComponent } from './components/about/struktur/struktur.component';
import { AkreditasiComponent } from './components/about/akreditasi/akreditasi.component';

// Import child components untuk Akademik
import { KalenderAkademikComponent } from './components/akademik/kalender-akademik/kalender-akademik.component';
import { KurikulumComponent } from './components/akademik/kurikulum/kurikulum.component';
import { DosenComponent } from './components/akademik/dosen/dosen.component';
import { BeasiswaComponent } from './components/akademik/beasiswa/beasiswa.component';

// ✅ BARU: Import child components untuk Kemahasiswaan
import { OrganisasiComponent } from './components/kemahasiswaan/organisasi/organisasi.component';
import { UkmComponent } from './components/kemahasiswaan/ukm/ukm.component';
import { PrestasiComponent } from './components/kemahasiswaan/prestasi/prestasi.component';

// Import child components untuk penelitian
import { PortalJurnalComponent } from './components/penelitian/portal-jurnal/portal-jurnal.component';
import { RepositoryComponent } from './components/penelitian/repository/repository.component';
import { PengabdianMasyarakatComponent } from './components/penelitian/pengabdian-masyarakat/pengabdian-masyarakat.component';

// Import child component untuk fasilitas
import { PerpustakaanComponent } from './components/fasilitas/perpustakaan/perpustakaan.component';
import { GaleriBEIComponent } from './components/fasilitas/galeri-BEI/galeri-BEI.component';
import { SentraKIComponent } from './components/fasilitas/sentra-KI/sentra-KI.component';

// Import program detail components
import { ProgramDetail1Component } from './components/programs/program-detail-1/program-detail-1.component';
import { ProgramDetail2Component } from './components/programs/program-detail-2/program-detail-2.component';
import { ProgramDetail3Component } from './components/programs/program-detail-3/program-detail-3.component';
import { ProgramDetail4Component } from './components/programs/program-detail-4/program-detail-4.component';

import { adminRoutes } from './admin/admin.routes';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'programs', component: ProgramsComponent },
  { path: 'programs/1', component: ProgramDetail1Component },
  { path: 'programs/2', component: ProgramDetail2Component },
  { path: 'programs/3', component: ProgramDetail3Component },
  { path: 'programs/4', component: ProgramDetail4Component },
  { path: 'programs/:id', component: ProgramsComponent },
  { path: 'admissions', component: AdmissionComponent },
  { path: 'campus-life', component: CampusLifeComponent },
  { path: 'news-events', component: NewsEventComponent },
  { path: 'news-events/:id', component: NewsDetailComponent },

  // About dengan child routes
  {
    path: 'about',
    component: AboutComponent,
    children: [
      {
        path: '',
        redirectTo: 'sejarah',
        pathMatch: 'full',
      },
      {
        path: 'sejarah',
        component: SejarahComponent,
      },
      {
        path: 'visi-misi',
        component: VisiMisiComponent,
      },
      {
        path: 'struktur',
        component: StrukturComponent,
      },
      {
        path: 'akreditasi',
        component: AkreditasiComponent,
      },
    ],
  },

  // Akademik routes (standalone components tanpa parent)
  {
    path: 'akademik/kalender-akademik',
    component: KalenderAkademikComponent,
  },
  {
    path: 'akademik/kurikulum',
    component: KurikulumComponent,
  },
  {
    path: 'akademik/dosen',
    component: DosenComponent,
  },
  {
    path: 'akademik/beasiswa',
    component: BeasiswaComponent,
  },

  // ✅ BARU: Kemahasiswaan routes (standalone components tanpa parent)
  {
    path: 'kemahasiswaan/organisasi',
    component: OrganisasiComponent,
  },
  {
    path: 'kemahasiswaan/ukm',
    component: UkmComponent,
  },
  {
    path: 'kemahasiswaan/prestasi',
    component: PrestasiComponent,
  },

  // Penelitian routes
  { path: 'penelitian/portal-jurnal', component: PortalJurnalComponent },
  {
    path: 'penelitian/repository',
    component: RepositoryComponent,
  },
  {
    path: 'penelitian/pengabdian-masyarakat',
    component: PengabdianMasyarakatComponent,
  },

  // Fasilitas routes
  {
    path: 'fasilitas/perpustakaan',
    component: PerpustakaanComponent,
  },
  {
    path: 'fasilitas/galeri-BEI',
    component: GaleriBEIComponent,
  },
  {
    path: 'fasilitas/sentra-KI',
    component: SentraKIComponent,
  },

  { path: 'portal', component: StudentPortalComponent },
  { path: 'contact', component: ContactComponent },

  // Admin routes
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.routes'),
  },

  { path: '**', redirectTo: '' },
];
