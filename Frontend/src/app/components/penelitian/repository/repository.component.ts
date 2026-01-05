import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Collection {
  nama: string;
  deskripsi: string;
  icon: string;
  count: string;
  kategori: string;
}

interface RecentDocument {
  judul: string;
  penulis: string;
  tahun: string;
  kategori: string;
  downloads: number;
}

@Component({
  selector: 'app-repository',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './repository.component.html',
  styleUrls: ['./repository.component.css']
})
export class RepositoryComponent {
  // Data koleksi repository
  collections: Collection[] = [
    {
      nama: 'Skripsi',
      deskripsi: 'Tugas akhir mahasiswa program sarjana (S1)',
      icon: '📚',
      count: '2500+',
      kategori: 'Mahasiswa'
    },
    {
      nama: 'Laporan PKL/Magang',
      deskripsi: 'Laporan praktik kerja lapangan dan magang industri',
      icon: '📖',
      count: '1000+',
      kategori: 'Mahasiswa'
    },
    {
      nama: 'Laporan Penelitian',
      deskripsi: 'Hasil penelitian dosen dan peneliti',
      icon: '🔬',
      count: '300+',
      kategori: 'Dosen'
    },
    {
      nama: 'Prosiding',
      deskripsi: 'Paper seminar dan konferensi ilmiah',
      icon: '📄',
      count: '500+',
      kategori: 'Dosen'
    },
    {
      nama: 'Artikel Jurnal',
      deskripsi: 'Publikasi artikel di jurnal ilmiah',
      icon: '📰',
      count: '400+',
      kategori: 'Dosen'
    },
    {
      nama: 'Buku & Modul',
      deskripsi: 'Buku ajar dan modul pembelajaran',
      icon: '📕',
      count: '150+',
      kategori: 'Dosen'
    }
  ];

  // Statistik repository
  stats = [
    { label: 'Total Dokumen', value: '4300+', icon: '📄' },
    { label: 'Total Unduhan', value: '100K+', icon: '📥' },
    { label: 'Pengunjung', value: '50K+', icon: '👥' },
    { label: 'Kontributor', value: '500+', icon: '✍️' }
  ];

  // Dokumen terbaru (sample data)
  recentDocuments: RecentDocument[] = [
    {
      judul: 'Sistem Informasi Manajemen Inventori Berbasis Web Menggunakan Framework Laravel',
      penulis: 'Ahmad Fauzi',
      tahun: '2024',
      kategori: 'Skripsi',
      downloads: 245
    },
    {
      judul: 'Analisis Penerapan PSAK 45 pada Organisasi Nirlaba di Kabupaten Lumajang',
      penulis: 'Siti Nurhaliza',
      tahun: '2024',
      kategori: 'Skripsi',
      downloads: 189
    },
    {
      judul: 'Strategi Pemasaran Digital UMKM di Era New Normal',
      penulis: 'Budi Santoso',
      tahun: '2024',
      kategori: 'Skripsi',
      downloads: 312
    },
    {
      judul: 'Implementasi Machine Learning untuk Prediksi Penjualan Retail',
      penulis: 'Dewi Kartika',
      tahun: '2023',
      kategori: 'Penelitian',
      downloads: 456
    },
    {
      judul: 'Pengembangan Aplikasi Mobile Learning Berbasis Android',
      penulis: 'Rizki Pratama',
      tahun: '2023',
      kategori: 'PKL',
      downloads: 198
    }
  ];

  // Kategori filter
  categories = ['Semua', 'Skripsi', 'PKL', 'Penelitian', 'Prosiding', 'Artikel'];
  activeCategory = 'Semua';

  // Fungsi untuk set kategori aktif
  setCategory(category: string): void {
    this.activeCategory = category;
  }

  // Fungsi untuk filter dokumen berdasarkan kategori
  getFilteredDocuments(): RecentDocument[] {
    if (this.activeCategory === 'Semua') {
      return this.recentDocuments;
    }
    return this.recentDocuments.filter(doc => doc.kategori === this.activeCategory);
  }

  // Fungsi untuk format angka download
  formatDownloads(downloads: number): string {
    if (downloads >= 1000) {
      return (downloads / 1000).toFixed(1) + 'K';
    }
    return downloads.toString();
  }
}
