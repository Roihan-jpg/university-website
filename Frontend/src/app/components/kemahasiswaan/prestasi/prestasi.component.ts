import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-prestasi',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './prestasi.component.html',
  styleUrls: ['./prestasi.component.css']
})
export class PrestasiComponent {
  
  activeCategory: string = 'akademik';

  statistics = [
    {
      icon: '🏆',
      number: '127',
      label: 'Total Prestasi',
      description: 'Prestasi yang diraih sepanjang 2024',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)'
    },
    {
      icon: '🥇',
      number: '45',
      label: 'Juara 1',
      description: 'Medali emas berbagai kompetisi',
      gradient: 'linear-gradient(135deg, #eab308 0%, #facc15 100%)'
    },
    {
      icon: '🌍',
      number: '23',
      label: 'Tingkat Nasional',
      description: 'Prestasi skala nasional',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%)'
    },
    {
      icon: '👥',
      number: '89',
      label: 'Mahasiswa Berprestasi',
      description: 'Mahasiswa yang meraih prestasi',
      gradient: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)'
    }
  ];

  categoryTabs = [
    { id: 'akademik', name: 'Akademik', icon: '📚' },
    { id: 'olahraga', name: 'Olahraga', icon: '⚽' },
    { id: 'seni', name: 'Seni & Budaya', icon: '🎨' },
    { id: 'teknologi', name: 'Teknologi', icon: '💻' }
  ];

  prestasiAkademik = [
    {
      judul: 'Lomba Karya Tulis Ilmiah Nasional 2024',
      juara: 'Juara 1',
      medal: '🥇',
      tingkat: 'Nasional',
      ribbonColor: '#eab308',
      tahun: '2024',
      tempat: 'Universitas Indonesia, Jakarta',
      peserta: ['Ahmad Fauzi', 'Siti Nurhaliza', 'Dewi Kartika'],
      pembimbing: 'Dr. Hendra Kusuma, M.Sc.'
    },
    {
      judul: 'National Business Plan Competition 2024',
      juara: 'Juara 2',
      medal: '🥈',
      tingkat: 'Nasional',
      ribbonColor: '#94a3b8',
      tahun: '2024',
      tempat: 'Institut Teknologi Bandung',
      peserta: ['Budi Santoso', 'Rina Wulandari', 'Eko Prasetyo'],
      pembimbing: 'Dr. Bambang Wijaya, M.M.'
    },
    {
      judul: 'Kompetisi Debat Bahasa Inggris Regional',
      juara: 'Juara 1',
      medal: '🥇',
      tingkat: 'Regional',
      ribbonColor: '#eab308',
      tahun: '2024',
      tempat: 'Universitas Brawijaya, Malang',
      peserta: ['Sarah Johnson', 'Michael Chen'],
      pembimbing: 'Dr. Sarah Johnson, M.Pd.'
    },
    {
      judul: 'Accounting Challenge Competition 2024',
      juara: 'Juara 3',
      medal: '🥉',
      tingkat: 'Nasional',
      ribbonColor: '#cd7f32',
      tahun: '2024',
      tempat: 'Universitas Airlangga, Surabaya',
      peserta: ['Nurul Hidayah', 'Agus Setiawan'],
      pembimbing: 'Dr. Hj. Nurul Hidayah, M.Ak.'
    }
  ];

  prestasiOlahraga = [
    {
      judul: 'Liga Futsal Mahasiswa Jawa Timur 2024',
      juara: 'Juara 2',
      medal: '🥈',
      tingkat: 'Provinsi',
      ribbonColor: '#94a3b8',
      tahun: '2024',
      tempat: 'GOR Universitas Negeri Surabaya',
      peserta: ['Tim Futsal PSDKU (12 pemain)'],
      pembimbing: 'Budi Santoso, S.Pd., M.Or.'
    },
    {
      judul: 'Kejuaraan Bulutangkis Antar Kampus',
      juara: 'Juara 1',
      medal: '🥇',
      tingkat: 'Regional',
      ribbonColor: '#eab308',
      tahun: '2024',
      tempat: 'Polinema Malang',
      peserta: ['Andi Setiawan', 'Dewi Lestari'],
      pembimbing: 'Dewi Kartika, S.Pd., M.Or.'
    },
    {
      judul: 'Turnamen Basket LIMA 2024',
      juara: 'Juara 3',
      medal: '🥉',
      tingkat: 'Nasional',
      ribbonColor: '#cd7f32',
      tahun: '2024',
      tempat: 'Jakarta International Expo',
      peserta: ['Tim Basket PSDKU (10 pemain)'],
      pembimbing: 'Eko Prasetyo, S.Pd., M.Pd.'
    },
    {
      judul: 'Kejuaraan Voli Pantai Mahasiswa',
      juara: 'Juara 2',
      medal: '🥈',
      tingkat: 'Regional',
      ribbonColor: '#94a3b8',
      tahun: '2024',
      tempat: 'Pantai Balekambang, Malang',
      peserta: ['Ahmad Fauzi', 'Rizki Pratama', 'Budi Santoso', 'Eko Prasetyo'],
      pembimbing: 'Ahmad Fauzi, S.Pd., M.Or.'
    }
  ];

  prestasiSeni = [
    {
      judul: 'Festival Tari Nusantara 2024',
      juara: 'Juara 1',
      medal: '🥇',
      tingkat: 'Nasional',
      ribbonColor: '#eab308',
      tahun: '2024',
      tempat: 'Taman Budaya Jawa Timur, Surabaya',
      peserta: ['Kelompok Tari PSDKU (15 penari)'],
      pembimbing: 'Ratna Dewi, S.Sn., M.Sn.'
    },
    {
      judul: 'Band Competition Jawa Timur 2024',
      juara: 'Juara 1',
      medal: '🥇',
      tingkat: 'Provinsi',
      ribbonColor: '#eab308',
      tahun: '2024',
      tempat: 'Balai Pemuda Surabaya',
      peserta: ['Band PSDKU: Rizki (Vokal), Andi (Gitar), Dewi (Bass), Budi (Drum)'],
      pembimbing: 'Siti Nurhaliza, S.Sn., M.Sn.'
    },
    {
      judul: 'Festival Teater Mahasiswa 2024',
      juara: 'Juara 2',
      medal: '🥈',
      tingkat: 'Nasional',
      ribbonColor: '#94a3b8',
      tahun: '2024',
      tempat: 'Gedung Kesenian Jakarta',
      peserta: ['Teater PSDKU (20 anggota)'],
      pembimbing: 'Bambang Wijaya, S.Sn., M.Sn.'
    }
  ];

  prestasiTeknologi = [
    {
      judul: 'Kontes Robot Indonesia 2024',
      juara: 'Juara 2',
      medal: '🥈',
      tingkat: 'Nasional',
      ribbonColor: '#94a3b8',
      tahun: '2024',
      tempat: 'Balai Sidang Universitas Indonesia',
      peserta: ['Eko Prasetyo', 'Ahmad Fauzi', 'Rizki Pratama'],
      pembimbing: 'Dr. Ir. Eko Prasetyo, M.T.'
    },
    {
      judul: 'Hackathon Competition 2024',
      juara: 'Juara 1',
      medal: '🥇',
      tingkat: 'Regional',
      ribbonColor: '#eab308',
      tahun: '2024',
      tempat: 'Polinema Malang',
      peserta: ['Andi Setiawan', 'Rina Wulandari', 'Siti Nurhaliza'],
      pembimbing: 'Dr. Ir. Eko Prasetyo, M.Kom.'
    },
    {
      judul: 'IoT Innovation Challenge 2024',
      juara: 'Juara 3',
      medal: '🥉',
      tingkat: 'Nasional',
      ribbonColor: '#cd7f32',
      tahun: '2024',
      tempat: 'Institut Teknologi Sepuluh Nopember',
      peserta: ['Ahmad Zainuri', 'Hendra Kusuma'],
      pembimbing: 'Dr. Ahmad Fauzi, M.T.'
    },
    {
      judul: 'Web Development Competition 2024',
      juara: 'Juara 1',
      medal: '🥇',
      tingkat: 'Regional',
      ribbonColor: '#eab308',
      tahun: '2024',
      tempat: 'Universitas Brawijaya',
      peserta: ['Siti Nurhaliza', 'Dewi Kartika', 'Budi Santoso'],
      pembimbing: 'Rina Wulandari, S.Kom., M.T.'
    }
  ];

  hallOfFame = [
    {
      nama: 'Ahmad Fauzi',
      prodi: 'Teknologi Rekayasa Perangkat Lunak',
      avatar: '👨‍🎓',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #1e3a8a 100%)',
      achievements: [
        'Juara 1 Hackathon Regional 2024',
        'Juara 2 Kontes Robot Indonesia 2024',
        'Best Innovation Award 2024'
      ],
      quote: 'Prestasi adalah hasil dari kerja keras, doa, dan pantang menyerah'
    },
    {
      nama: 'Siti Nurhaliza',
      prodi: 'Akuntansi Perpajakan',
      avatar: '👩‍🎓',
      gradient: 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)',
      achievements: [
        'Juara 1 LKTI Nasional 2024',
        'Best Vocalist Music Festival 2024',
        'IPK 4.00 - Cumlaude'
      ],
      quote: 'Belajar dengan passion, berprestasi dengan keikhlasan'
    },
    {
      nama: 'Budi Santoso',
      prodi: 'Manajemen Bisnis',
      avatar: '👨‍💼',
      gradient: 'linear-gradient(135deg, #10b981 0%, #065f46 100%)',
      achievements: [
        'Juara 2 National Business Plan 2024',
        'Wirausaha Muda Berprestasi 2024',
        'CEO Startup Sukses'
      ],
      quote: 'Kesuksesan dimulai dari mimpi yang dieksekusi dengan aksi nyata'
    }
  ];

  timelinePrestasi = [
    {
      month: 'Januari',
      year: '2024',
      icon: '🏆',
      title: 'Juara 1 Hackathon Regional',
      description: 'Tim Robotika PSDKU berhasil meraih juara pertama dalam kompetisi hackathon tingkat regional',
      tags: ['Teknologi', 'Regional']
    },
    {
      month: 'Maret',
      year: '2024',
      icon: '🥇',
      title: 'Juara 1 LKTI Nasional',
      description: 'Mahasiswa PSDKU menyabet juara pertama Lomba Karya Tulis Ilmiah tingkat nasional',
      tags: ['Akademik', 'Nasional']
    },
    {
      month: 'Mei',
      year: '2024',
      icon: '⚽',
      title: 'Juara 2 Liga Futsal Jatim',
      description: 'Tim Futsal PSDKU finish di posisi runner-up Liga Futsal Mahasiswa Jawa Timur',
      tags: ['Olahraga', 'Provinsi']
    },
    {
      month: 'Juli',
      year: '2024',
      icon: '🎨',
      title: 'Juara 1 Festival Tari Nusantara',
      description: 'Kelompok tari tradisional PSDKU juara pertama di Festival Tari Nusantara',
      tags: ['Seni', 'Nasional']
    },
    {
      month: 'September',
      year: '2024',
      icon: '🤖',
      title: 'Juara 2 Kontes Robot Indonesia',
      description: 'Tim Robotika meraih perak di ajang Kontes Robot Indonesia tingkat nasional',
      tags: ['Teknologi', 'Nasional']
    },
    {
      month: 'November',
      year: '2024',
      icon: '🎸',
      title: 'Juara 1 Band Competition Jatim',
      description: 'Band PSDKU menjadi juara pertama di kompetisi band se-Jawa Timur',
      tags: ['Seni', 'Provinsi']
    }
  ];

  supports = [
    {
      icon: '💰',
      title: 'Beasiswa Prestasi',
      description: 'Pemberian beasiswa khusus bagi mahasiswa yang meraih prestasi tingkat regional hingga nasional'
    },
    {
      icon: '👨‍🏫',
      title: 'Pembimbingan Intensif',
      description: 'Pendampingan oleh dosen pembimbing yang berpengalaman dalam berbagai bidang kompetisi'
    },
    {
      icon: '🏢',
      title: 'Fasilitas Lengkap',
      description: 'Akses ke laboratorium, studio, dan sarana prasarana berkualitas untuk latihan dan persiapan'
    },
    {
      icon: '🌐',
      title: 'Networking & Exposure',
      description: 'Kesempatan mengikuti berbagai kompetisi dan membangun jaringan dengan institusi lain'
    },
    {
      icon: '📚',
      title: 'Pengembangan Skill',
      description: 'Program pelatihan dan workshop untuk meningkatkan kompetensi sesuai bidang prestasi'
    },
    {
      icon: '🎯',
      title: 'Apresiasi & Reward',
      description: 'Penghargaan dan pengakuan resmi dari kampus untuk setiap pencapaian prestasi'
    }
  ];

  setActiveCategory(category: string) {
    this.activeCategory = category;
  }
}
