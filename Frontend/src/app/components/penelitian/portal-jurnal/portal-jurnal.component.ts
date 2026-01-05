import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Jurnal {
  nama: string;
  singkatan: string;
  deskripsi: string;
  icon: string;
  issn: string;
  sinta: string;
  terbit: string;
  link: string;
}

@Component({
  selector: 'app-portal-jurnal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portal-jurnal.component.html',
  styleUrls: ['./portal-jurnal.component.css']
})
export class PortalJurnalComponent {
  // Data jurnal
  jurnalList: Jurnal[] = [
    {
      nama: 'Jurnal Ilmiah Teknologi Informasi dan Komputer',
      singkatan: 'JITIKA',
      deskripsi: 'Jurnal yang memuat artikel ilmiah di bidang teknologi informasi, sistem informasi, dan ilmu komputer.',
      icon: '💻',
      issn: '2715-3142',
      sinta: 'SINTA 4',
      terbit: '2x/tahun (Juni & Desember)',
      link: '#'
    },
    {
      nama: 'Jurnal Akuntansi dan Bisnis Indonesia',
      singkatan: 'JAKBI',
      deskripsi: 'Jurnal yang memuat artikel ilmiah di bidang akuntansi, audit, perpajakan, dan sistem informasi akuntansi.',
      icon: '📊',
      issn: '2715-3150',
      sinta: 'SINTA 5',
      terbit: '2x/tahun (Mei & November)',
      link: '#'
    },
    {
      nama: 'Jurnal Ilmiah Manajemen dan Bisnis',
      singkatan: 'JIMB',
      deskripsi: 'Jurnal yang memuat artikel ilmiah di bidang manajemen, kewirausahaan, pemasaran, dan SDM.',
      icon: '📈',
      issn: '2715-3169',
      sinta: 'SINTA 5',
      terbit: '2x/tahun (April & Oktober)',
      link: '#'
    }
  ];

  // Statistik publikasi
  stats = [
    { label: 'Artikel Terbit', value: '500+', icon: '📄' },
    { label: 'Penulis Terdaftar', value: '200+', icon: '✍️' },
    { label: 'Total Unduhan', value: '50K+', icon: '📥' },
    { label: 'Jurnal Terakreditasi', value: '3', icon: '🏆' }
  ];

  // Panduan penulis
  panduanSteps = [
    {
      step: 1,
      title: 'Daftar Akun',
      description: 'Buat akun di portal OJS jurnal yang dituju'
    },
    {
      step: 2,
      title: 'Download Template',
      description: 'Unduh template penulisan artikel yang tersedia'
    },
    {
      step: 3,
      title: 'Tulis Artikel',
      description: 'Susun artikel sesuai template dan pedoman penulisan'
    },
    {
      step: 4,
      title: 'Submit Manuskrip',
      description: 'Kirim artikel melalui sistem OJS'
    },
    {
      step: 5,
      title: 'Review Process',
      description: 'Menunggu proses blind peer review'
    },
    {
      step: 6,
      title: 'Revisi & Publikasi',
      description: 'Lakukan revisi jika diperlukan dan tunggu publikasi'
    }
  ];
}
