import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface QuickAccess {
  icon: string;
  title: string;
  description: string;
  link: string;
}

interface Collection {
  icon: string;
  nama: string;
  deskripsi: string;
  items: string[];
}

interface Service {
  number: string;
  nama: string;
  deskripsi: string;
}

interface BookCategory {
  kategori: string;
  jumlah: number;
  icon: string;
  color: string;
}

interface OperatingHour {
  hari: string;
  jam: string;
  keterangan?: string;
}

interface LibraryRule {
  icon: string;
  text: string;
}

@Component({
  selector: 'app-perpustakaan',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './perpustakaan.component.html',
  styleUrls: ['./perpustakaan.component.css']
})
export class PerpustakaanComponent {
  // Quick Access Links
  quickAccess: QuickAccess[] = [
    {
      icon: '🔍',
      title: 'Katalog Online',
      description: 'Cari buku dan jurnal',
      link: '#'
    },
    {
      icon: '📚',
      title: 'E-Library',
      description: 'Akses koleksi digital',
      link: '#'
    },
    {
      icon: '📖',
      title: 'E-Journal',
      description: 'Jurnal ilmiah online',
      link: '#'
    },
    {
      icon: '💾',
      title: 'Repository',
      description: 'Karya ilmiah mahasiswa',
      link: '#'
    }
  ];

  // Statistik
  stats = [
    { label: 'Judul Buku', value: '15,000+', icon: '📚' },
    { label: 'Jurnal Ilmiah', value: '500+', icon: '📰' },
    { label: 'E-Books', value: '3,000+', icon: '💻' },
    { label: 'Skripsi/Tesis', value: '1,500+', icon: '🎓' }
  ];

  // Koleksi Perpustakaan
  collections: Collection[] = [
    {
      icon: '📚',
      nama: 'Buku Teks',
      deskripsi: 'Koleksi buku teks untuk semua mata kuliah, dari buku dasar hingga tingkat lanjut.',
      items: [
        'Informatika & Teknologi',
        'Manajemen Bisnis',
        'Akuntansi & Keuangan',
        'Matematika & Statistika'
      ]
    },
    {
      icon: '📰',
      nama: 'Jurnal & Publikasi',
      deskripsi: 'Akses ke ratusan jurnal ilmiah nasional dan internasional, baik cetak maupun elektronik.',
      items: [
        'Jurnal Terindeks Scopus',
        'Jurnal Terakreditasi Nasional',
        'Prosiding Konferensi',
        'Majalah Ilmiah'
      ]
    },
    {
      icon: '💻',
      nama: 'Koleksi Digital',
      deskripsi: 'Ribuan koleksi digital yang dapat diakses kapan saja dan di mana saja.',
      items: [
        'E-Books',
        'E-Journals',
        'Video Tutorial',
        'Database Online'
      ]
    },
    {
      icon: '🎓',
      nama: 'Karya Ilmiah',
      deskripsi: 'Repository karya ilmiah mahasiswa dan dosen untuk referensi penelitian.',
      items: [
        'Skripsi',
        'Tesis',
        'Laporan Penelitian',
        'Artikel Ilmiah'
      ]
    }
  ];

  // Layanan
  services: Service[] = [
    {
      number: '01',
      nama: 'Layanan Sirkulasi',
      deskripsi: 'Peminjaman dan pengembalian buku dengan sistem online yang terintegrasi dengan SIAKAD.'
    },
    {
      number: '02',
      nama: 'Layanan Referensi',
      deskripsi: 'Bantuan dalam pencarian informasi dan sumber referensi untuk kebutuhan akademik.'
    },
    {
      number: '03',
      nama: 'Layanan Digital',
      deskripsi: 'Akses ke koleksi digital, database online, dan e-resources 24/7.'
    },
    {
      number: '04',
      nama: 'Ruang Baca',
      deskripsi: 'Ruang baca yang nyaman dengan kapasitas 200 orang, dilengkapi AC dan WiFi.'
    },
    {
      number: '05',
      nama: 'Ruang Diskusi',
      deskripsi: 'Area khusus untuk diskusi kelompok dengan fasilitas proyektor dan whiteboard.'
    },
    {
      number: '06',
      nama: 'Computer Area',
      deskripsi: '20 unit komputer dengan koneksi internet cepat untuk akses informasi online.'
    }
  ];

  // Kategori Buku dengan warna berbeda
  bookCategories: BookCategory[] = [
    { kategori: 'Teknologi Informasi', jumlah: 3500, icon: '💻', color: '#3B82F6' },
    { kategori: 'Manajemen & Bisnis', jumlah: 2800, icon: '💼', color: '#10B981' },
    { kategori: 'Akuntansi & Keuangan', jumlah: 2500, icon: '💰', color: '#F59E0B' },
    { kategori: 'Matematika & Sains', jumlah: 1800, icon: '🔬', color: '#8B5CF6' },
    { kategori: 'Bahasa & Sastra', jumlah: 1200, icon: '📖', color: '#EF4444' },
    { kategori: 'Umum & Referensi', jumlah: 3200, icon: '📚', color: '#6366F1' }
  ];

  // Jam Operasional
  operatingHours: OperatingHour[] = [
    { hari: 'Senin - Kamis', jam: '08.00 - 20.00 WIB', keterangan: '' },
    { hari: 'Jumat', jam: '08.00 - 16.30 WIB', keterangan: '' },
    { hari: 'Sabtu', jam: '08.00 - 15.00 WIB', keterangan: '' },
    { hari: 'Minggu & Libur', jam: 'Tutup', keterangan: '* Jam operasional dapat berubah saat periode ujian' }
  ];

  // Tata Tertib
  rules: LibraryRule[] = [
    { icon: '✓', text: 'Menunjukkan kartu identitas (KTM/KTP) saat memasuki perpustakaan' },
    { icon: '✓', text: 'Menjaga ketenangan dan kerapihan di area perpustakaan' },
    { icon: '✓', text: 'Tidak membawa makanan dan minuman ke dalam ruang baca' },
    { icon: '✓', text: 'Mengembalikan buku tepat waktu untuk menghindari denda' },
    { icon: '✓', text: 'Tidak merusak atau mencoret-coret koleksi perpustakaan' },
    { icon: '✓', text: 'Menempatkan kembali buku pada rak yang telah ditentukan' }
  ];
}
