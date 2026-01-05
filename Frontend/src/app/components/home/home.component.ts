// home.component.ts
// Integrated with Spring Boot Backend via ProgramService & NewsService

import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';

// Import Services
import { ProgramService } from '../../services/programs.service';
import { NewsService } from '../../services/news-events.service';

// Import Models
import { Program } from '../../models/program.model';
import { NewsEvents } from '../../models/news-events.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit, OnDestroy {
  // Data from Backend
  programs: Program[] = [];
  news: NewsEvents[] = [];

  // Loading states
  isLoadingPrograms = true;
  isLoadingNews = true;

  // Error states
  programsError: string | null = null;
  newsError: string | null = null;

  // Subscriptions
  private subscriptions: Subscription[] = [];

  // Statistics Data (bisa di-fetch dari backend jika ada endpoint)
  stats = [
    { icon: '📚', value: '4', label: 'Program Studi' },
    { icon: '👨‍🎓', value: '500+', label: 'Mahasiswa Aktif' },
    { icon: '👨‍🏫', value: '50+', label: 'Dosen Berkualitas' },
    { icon: '💼', value: '95%', label: 'Lulusan Terserap Kerja' },
  ];

  // Features / Why Choose Us
  features = [
    {
      icon: '🏆',
      title: 'Terakreditasi',
      description:
        'Semua program studi terakreditasi oleh BAN-PT dengan nilai yang baik',
    },
    {
      icon: '🤝',
      title: 'Kerjasama Industri',
      description:
        'Bekerjasama dengan berbagai perusahaan untuk program magang dan penempatan kerja',
    },
    {
      icon: '💡',
      title: 'Kurikulum Terkini',
      description:
        'Kurikulum yang selalu diperbarui sesuai kebutuhan industri dan perkembangan teknologi',
    },
    {
      icon: '🎯',
      title: 'Pembelajaran Praktis',
      description:
        'Fokus pada pembelajaran berbasis praktik dengan fasilitas laboratorium modern',
    },
    {
      icon: '🌍',
      title: 'Jaringan Alumni',
      description:
        'Jaringan alumni yang luas di berbagai perusahaan nasional dan multinasional',
    },
    {
      icon: '💰',
      title: 'Beasiswa',
      description:
        'Berbagai program beasiswa tersedia untuk mahasiswa berprestasi dan kurang mampu',
    },
  ];

  // Testimonials
  testimonials = [
    {
      name: 'Andi Pratama',
      program: 'Teknologi Informasi',
      year: 'Angkatan 2023',
      text: 'POLINEMA PSDKU memberikan saya kesempatan untuk berkembang tidak hanya secara akademik, tetapi juga dalam kepemimpinan dan keterampilan sosial yang sangat berguna.',
    },
    {
      name: 'Siti Nurhaliza',
      program: 'Akuntansi',
      year: 'Angkatan 2022',
      text: 'Fasilitas yang modern dan dosen yang kompeten membuat pengalaman belajar saya sangat berkesan dan bermanfaat untuk karir saya.',
    },
    {
      name: 'Budi Santoso',
      program: 'Teknologi Rekayasa Otomotif',
      year: 'Alumni 2024',
      text: 'Program magang dan kerjasama industri membantu saya mendapatkan pekerjaan bahkan sebelum lulus kuliah. Sangat memuaskan!',
    },
  ];

  constructor(
    private programService: ProgramService,
    private newsService: NewsService
  ) {}

  ngOnInit(): void {
    this.loadPrograms();
    this.loadNews();
  }

  ngOnDestroy(): void {
    // Unsubscribe all subscriptions to prevent memory leaks
    this.subscriptions.forEach((sub) => sub.unsubscribe());
  }

  // Load Programs from Spring Boot Backend
  private loadPrograms(): void {
    this.isLoadingPrograms = true;
    this.programsError = null;

    const sub = this.programService.getPrograms().subscribe({
      next: (programs) => {
        // Ambil maksimal 4 program untuk ditampilkan di home
        this.programs = programs.slice(0, 4);
        this.isLoadingPrograms = false;

        // Update stats dengan jumlah program aktual
        this.updateProgramStats(programs.length);
      },
      error: (error) => {
        console.error('Error loading programs:', error);
        this.programsError = 'Gagal memuat data program studi';
        this.isLoadingPrograms = false;

        // Fallback ke data default jika backend error
        
      },
    });

    this.subscriptions.push(sub);
  }

  // Load News from NewsService
  private loadNews(): void {
    this.isLoadingNews = true;
    this.newsError = null;

    const sub = this.newsService.getNews().subscribe({
      next: (news) => {
        console.log('News loaded:', news); // Debug log
        // Ambil 3 berita terbaru untuk ditampilkan di home
        this.news = news.slice(0, 3);
        this.isLoadingNews = false;
      },
      error: (error) => {
        console.error('Error loading news:', error);
        this.newsError = 'Gagal memuat berita';
        this.isLoadingNews = false;
      },
    });

    this.subscriptions.push(sub);
  }

  // Update statistics based on actual data
  private updateProgramStats(programCount: number): void {
    this.stats[0].value = programCount.toString();
  }

  // Get icon for program based on jurusan/field
  getProgramIcon(program: Program): string {
    const iconMap: { [key: string]: string } = {
      'Teknologi Rekayasa Otomotif': '🚗',
      'Teknologi Sipil': '🏗️',
      Akuntansi: '💼',
      'Teknologi Informasi': '💻',
      Informatika: '💻',
      Manajemen: '📊',
      Otomotif: '🚗',
      Sipil: '🏗️',
    };

    // Check by name first
    if (iconMap[program.name]) {
      return iconMap[program.name];
    }

    // Check by jurusan
    if (program.jurusan && iconMap[program.jurusan]) {
      return iconMap[program.jurusan];
    }

    // Check by field
    if (program.field && iconMap[program.field]) {
      return iconMap[program.field];
    }

    // Default icon
    return '🎓';
  }

  // Get degree label
  getDegreeLabel(program: Program): string {
    if (program.jenjang === 'D4') {
      return 'D-IV (Sarjana Terapan)';
    } else if (program.jenjang === 'D3') {
      return 'D-III (Ahli Madya)';
    }
    return program.degree || 'Diploma';
  }

  // Fallback programs jika backend tidak tersedia
 

  // Helper Methods
  formatDate(dateStr: string | Date): string {
    const date = typeof dateStr === 'string' ? new Date(dateStr) : dateStr;
    const options: Intl.DateTimeFormatOptions = {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    };
    return date.toLocaleDateString('id-ID', options);
  }

  formatNumber(num: number): string {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
  }

  // Track by functions for ngFor optimization
  trackByProgramId(index: number, program: Program): number {
    return program.id;
  }

  trackByNewsId(index: number, news: NewsEvents): number {
    return news.id;
  }

  // Truncate text to specified length
  truncateText(text: string, maxLength: number = 100): string {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
  }
}
