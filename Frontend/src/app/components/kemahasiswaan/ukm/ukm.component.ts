import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ukm',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ukm.component.html',
  styleUrls: ['./ukm.component.css']
})
export class UkmComponent {
  
  categories = [
    {
      icon: '⚽',
      nama: 'Olahraga',
      deskripsi: 'Pengembangan kebugaran jasmani dan prestasi olahraga',
      jumlah: 6
    },
    {
      icon: '🎨',
      nama: 'Seni & Budaya',
      deskripsi: 'Apresiasi dan pengembangan seni budaya Indonesia',
      jumlah: 5
    },
    {
      icon: '🧠',
      nama: 'Penalaran & Keilmuan',
      deskripsi: 'Pengembangan kemampuan berpikir kritis dan akademik',
      jumlah: 4
    },
    {
      icon: '🤝',
      nama: 'Sosial & Kemasyarakatan',
      deskripsi: 'Kepedulian sosial dan pengabdian masyarakat',
      jumlah: 3
    }
  ];

  ukmOlahraga = [
    {
      nama: 'UKM Futsal',
      icon: '⚽',
      kategori: 'Olahraga',
      badgeColor: '#10b981',
      gradient: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
      deskripsi: 'Unit kegiatan mahasiswa yang fokus pada pengembangan kemampuan dan prestasi futsal tingkat kampus hingga nasional.',
      pembina: 'Budi Santoso, S.Pd., M.Or.',
      anggota: '45 Mahasiswa',
      prestasi: [
        'Juara 2 Liga Futsal Mahasiswa Jawa Timur 2024',
        'Juara 1 Polinema Cup 2024',
        'Best Player Award Lumajang Tournament 2024'
      ],
      jadwal: 'Senin & Rabu, 16:00 - 18:00 WIB'
    },
    {
      nama: 'UKM Basket',
      icon: '🏀',
      kategori: 'Olahraga',
      badgeColor: '#f59e0b',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
      deskripsi: 'Wadah bagi mahasiswa yang memiliki minat dan bakat dalam olahraga basket untuk berkembang dan berprestasi.',
      pembina: 'Eko Prasetyo, S.Pd., M.Pd.',
      anggota: '38 Mahasiswa',
      prestasi: [
        'Juara 3 LIMA Basketball 2024',
        'Juara 1 Invitasi Basket Antar Kampus 2024',
        'Best Team Spirit Award 2024'
      ],
      jadwal: 'Selasa & Kamis, 15:30 - 17:30 WIB'
    },
    {
      nama: 'UKM Badminton',
      icon: '🏸',
      kategori: 'Olahraga',
      badgeColor: '#3b82f6',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%)',
      deskripsi: 'Mengembangkan kemampuan bermain bulutangkis dan meraih prestasi di berbagai kompetisi tingkat regional dan nasional.',
      pembina: 'Dewi Kartika, S.Pd., M.Or.',
      anggota: '42 Mahasiswa',
      prestasi: [
        'Juara 1 Ganda Putra Kejuaraan Lumajang 2024',
        'Juara 2 Tunggal Putri Polinema Open 2024',
        'Semifinalis Kejuaraan Jawa Timur 2024'
      ],
      jadwal: 'Rabu & Jumat, 16:00 - 18:00 WIB'
    },
    {
      nama: 'UKM Voli',
      icon: '🏐',
      kategori: 'Olahraga',
      badgeColor: '#ef4444',
      gradient: 'linear-gradient(135deg, #ef4444 0%, #f87171 100%)',
      deskripsi: 'Unit kegiatan yang menampung mahasiswa pecinta olahraga voli untuk berlatih dan bertanding di berbagai kompetisi.',
      pembina: 'Ahmad Fauzi, S.Pd., M.Or.',
      anggota: '36 Mahasiswa',
      prestasi: [
        'Juara 1 Proliga Voli Mahasiswa 2024',
        'Juara 2 Turnamen Voli Pantai 2024',
        'Best Defense Team 2024'
      ],
      jadwal: 'Senin & Kamis, 15:00 - 17:00 WIB'
    }
  ];

  ukmSeni = [
    {
      nama: 'UKM Musik & Band',
      icon: '🎸',
      kategori: 'Seni',
      badgeColor: '#8b5cf6',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)',
      deskripsi: 'Wadah bagi mahasiswa yang memiliki passion di bidang musik untuk berkreasi dan mengekspresikan karya musik.',
      pembina: 'Siti Nurhaliza, S.Sn., M.Sn.',
      anggota: '35 Mahasiswa',
      prestasi: [
        'Juara 1 Band Competition Jatim 2024',
        'Best Vocalist Award Music Festival 2024',
        'Performer Polinema Music Night 2024'
      ],
      jadwal: 'Selasa & Jumat, 16:00 - 18:30 WIB'
    },
    {
      nama: 'UKM Tari Tradisional',
      icon: '💃',
      kategori: 'Seni',
      badgeColor: '#ec4899',
      gradient: 'linear-gradient(135deg, #ec4899 0%, #f472b6 100%)',
      deskripsi: 'Melestarikan dan mengembangkan seni tari tradisional Indonesia melalui latihan rutin dan penampilan di berbagai acara.',
      pembina: 'Ratna Dewi, S.Sn., M.Sn.',
      anggota: '28 Mahasiswa',
      prestasi: [
        'Juara 1 Festival Tari Nusantara 2024',
        'Best Choreography Award Jatim 2024',
        'Performer Gala Dinner Wisuda 2024'
      ],
      jadwal: 'Rabu & Sabtu, 15:00 - 17:00 WIB'
    },
    {
      nama: 'UKM Teater',
      icon: '🎭',
      kategori: 'Seni',
      badgeColor: '#06b6d4',
      gradient: 'linear-gradient(135deg, #06b6d4 0%, #22d3ee 100%)',
      deskripsi: 'Mengembangkan seni peran dan teater melalui latihan akting, penulisan naskah, dan pementasan karya teater.',
      pembina: 'Bambang Wijaya, S.Sn., M.Sn.',
      anggota: '30 Mahasiswa',
      prestasi: [
        'Juara 2 Festival Teater Mahasiswa 2024',
        'Best Actor Award Jatim Theatre 2024',
        'Pementasan 5 Naskah Original 2024'
      ],
      jadwal: 'Senin & Kamis, 16:30 - 19:00 WIB'
    }
  ];

  ukmPenalaran = [
    {
      nama: 'UKM English Club',
      icon: '🗣️',
      kategori: 'Keilmuan',
      badgeColor: '#0ea5e9',
      gradient: 'linear-gradient(135deg, #0ea5e9 0%, #38bdf8 100%)',
      deskripsi: 'Meningkatkan kemampuan berbahasa Inggris melalui diskusi, debat, dan berbagai kegiatan berbahasa Inggris.',
      pembina: 'Dr. Sarah Johnson, M.Pd.',
      anggota: '52 Mahasiswa',
      prestasi: [
        'Juara 1 English Debate Competition 2024',
        'Best Speaker Award Regional 2024',
        'TOEFL Preparation Program Success Rate 95%'
      ],
      jadwal: 'Rabu & Jumat, 14:00 - 16:00 WIB'
    },
    {
      nama: 'UKM Robotika',
      icon: '🤖',
      kategori: 'Keilmuan',
      badgeColor: '#6366f1',
      gradient: 'linear-gradient(135deg, #6366f1 0%, #818cf8 100%)',
      deskripsi: 'Mengembangkan inovasi dan kreativitas di bidang robotika dan otomasi melalui riset dan kompetisi.',
      pembina: 'Dr. Ir. Eko Prasetyo, M.T.',
      anggota: '40 Mahasiswa',
      prestasi: [
        'Juara 2 Kontes Robot Indonesia 2024',
        'Best Innovation Award Robot Competition 2024',
        'Finalist International Robot Olympiad 2024'
      ],
      jadwal: 'Selasa & Kamis, 15:00 - 18:00 WIB'
    },
    {
      nama: 'UKM Karya Tulis Ilmiah',
      icon: '📚',
      kategori: 'Keilmuan',
      badgeColor: '#14b8a6',
      gradient: 'linear-gradient(135deg, #14b8a6 0%, #2dd4bf 100%)',
      deskripsi: 'Mengembangkan kemampuan menulis karya ilmiah dan riset untuk berbagai kompetisi tingkat nasional.',
      pembina: 'Prof. Dr. Hendra Kusuma, M.Sc.',
      anggota: '35 Mahasiswa',
      prestasi: [
        'Juara 1 LKTI Nasional 2024',
        'Best Research Paper Award 2024',
        '10 Publikasi Jurnal Nasional 2024'
      ],
      jadwal: 'Senin & Rabu, 14:00 - 16:00 WIB'
    }
  ];

  benefits = [
    {
      icon: '🎯',
      title: 'Pengembangan Skill',
      description: 'Meningkatkan kemampuan sesuai bidang minat yang dipilih secara konsisten'
    },
    {
      icon: '🏆',
      title: 'Peluang Prestasi',
      description: 'Kesempatan mengikuti kompetisi dan meraih prestasi tingkat regional hingga nasional'
    },
    {
      icon: '🤝',
      title: 'Networking',
      description: 'Membangun relasi dengan sesama anggota UKM dan komunitas eksternal'
    },
    {
      icon: '💪',
      title: 'Karakter Building',
      description: 'Membentuk karakter disiplin, tanggung jawab, dan jiwa kepemimpinan'
    },
    {
      icon: '🎓',
      title: 'Sertifikat & Penghargaan',
      description: 'Mendapatkan sertifikat dan penghargaan yang menunjang karir masa depan'
    },
    {
      icon: '😊',
      title: 'Stress Relief',
      description: 'Menyegarkan pikiran dari rutinitas akademik melalui kegiatan positif'
    }
  ];

  registrationSteps = [
    {
      icon: '📝',
      title: 'Isi Formulir Pendaftaran',
      description: 'Lengkapi formulir pendaftaran online dengan data diri yang valid'
    },
    {
      icon: '👥',
      title: 'Mengikuti Seleksi/Orientasi',
      description: 'Ikuti sesi orientasi atau seleksi sesuai dengan UKM yang dipilih'
    },
    {
      icon: '✅',
      title: 'Verifikasi Data',
      description: 'Menunggu verifikasi dan konfirmasi dari pengurus UKM'
    },
    {
      icon: '🎉',
      title: 'Resmi Menjadi Anggota',
      description: 'Selamat! Kamu resmi menjadi anggota UKM dan dapat mengikuti kegiatan'
    }
  ];
}
