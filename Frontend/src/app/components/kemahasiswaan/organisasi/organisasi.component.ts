import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-organisasi',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './organisasi.component.html',
  styleUrls: ['./organisasi.component.css']
})
export class OrganisasiComponent {
  
  mainOrganizations = [
    {
      nama: 'BEM PSDKU Lumajang',
      icon: '👑',
      kategori: 'Eksekutif',
      color: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
      tagline: 'Penggerak Aspirasi Mahasiswa',
      deskripsi: 'Badan Eksekutif Mahasiswa adalah organisasi tertinggi di tingkat kampus yang bertugas mewakili dan memperjuangkan aspirasi seluruh mahasiswa PSDKU Polinema Lumajang.',
      ketua: 'Muhammad Rizki Pratama',
      programs: [
        'Aspirasi Mahasiswa',
        'Kegiatan Kemahasiswaan',
        'Advokasi Mahasiswa',
        'Kerjasama Eksternal'
      ],
      contact: '📧 bem.lumajang@polinema.ac.id'
    },
    {
      nama: 'DPM PSDKU Lumajang',
      icon: '📋',
      kategori: 'Legislatif',
      color: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
      tagline: 'Pengawas Jalannya Organisasi',
      deskripsi: 'Dewan Perwakilan Mahasiswa adalah lembaga legislatif yang mengawasi kinerja BEM dan menyalurkan aspirasi mahasiswa melalui mekanisme demokratis.',
      ketua: 'Siti Aminah',
      programs: [
        'Pengawasan BEM',
        'Mediasi Mahasiswa',
        'Rapat Evaluasi',
        'Pembuatan Kebijakan'
      ],
      contact: '📧 dpm.lumajang@polinema.ac.id'
    },
    {
      nama: 'USMA Polinema',
      icon: '🕌',
      kategori: 'Kerohanian',
      color: 'linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%)',
      tagline: 'Unit Spiritual Muslim yang Aktif',
      deskripsi: 'Unit Kegiatan Mahasiswa bidang kerohanian Islam yang membina dan mengembangkan spiritualitas mahasiswa muslim melalui berbagai kegiatan keislaman.',
      ketua: 'Ahmad Fauzi',
      programs: [
        'Kajian Islam Rutin',
        'Ramadhan Festival',
        'Mentoring Agama',
        'Bakti Sosial'
      ],
      contact: '📧 usma@polinema.ac.id'
    }
  ];

  himpunans = [
    {
      nama: 'HMJ Teknik Informatika',
      prodi: 'Teknologi Rekayasa Perangkat Lunak',
      icon: '💻',
      motto: 'Innovate, Code, Create',
      ketua: 'Andi Setiawan',
      anggota: '250+ Mahasiswa',
      activities: ['Coding Competition', 'Tech Talk', 'Workshop', 'Hackathon']
    },
    {
      nama: 'HMJ Akuntansi',
      prodi: 'Akuntansi Perpajakan',
      icon: '💼',
      motto: 'Professional, Integrity, Excellence',
      ketua: 'Dewi Lestari',
      anggota: '180+ Mahasiswa',
      activities: ['Tax Workshop', 'Seminar', 'Audit Training', 'Study Visit']
    },
    {
      nama: 'HMJ Manajemen Bisnis',
      prodi: 'Manajemen Bisnis',
      icon: '📊',
      motto: 'Lead, Manage, Succeed',
      ketua: 'Budi Santoso',
      anggota: '200+ Mahasiswa',
      activities: ['Business Plan', 'Marketing Day', 'Expo', 'Entrepreneur']
    },
    {
      nama: 'HMJ Teknik Manufaktur',
      prodi: 'Teknik Manufaktur',
      icon: '🏭',
      motto: 'Design, Build, Innovate',
      ketua: 'Eko Prasetyo',
      anggota: '150+ Mahasiswa',
      activities: ['Factory Visit', 'CAD Workshop', 'Innovation', 'Project']
    }
  ];

  benefits = [
    {
      icon: '🎯',
      title: 'Pengembangan Soft Skills',
      description: 'Meningkatkan kemampuan komunikasi, leadership, dan teamwork yang sangat dibutuhkan di dunia kerja'
    },
    {
      icon: '🤝',
      title: 'Networking Luas',
      description: 'Membangun relasi dengan mahasiswa, alumni, dan profesional dari berbagai bidang'
    },
    {
      icon: '🏆',
      title: 'Pengalaman Berharga',
      description: 'Mendapat pengalaman organisasi yang menjadi nilai tambah dalam CV dan karir masa depan'
    },
    {
      icon: '📚',
      title: 'Ilmu Praktis',
      description: 'Belajar manajemen event, keuangan, dan organisasi secara langsung melalui praktik'
    },
    {
      icon: '💡',
      title: 'Kreativitas & Inovasi',
      description: 'Wadah untuk menyalurkan ide-ide kreatif dan inovatif dalam berbagai program kerja'
    },
    {
      icon: '🎓',
      title: 'Prestasi & Penghargaan',
      description: 'Kesempatan meraih prestasi dan penghargaan di tingkat kampus hingga nasional'
    }
  ];
}
