import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Dosen {
  nama: string;
  nidn: string;
  jabatan: string;
  prodi: string;
  pendidikan: string;
  expertise: string[];
  email: string;
  scholar: string;
}

@Component({
  selector: 'app-dosen',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dosen.component.html',
  styleUrls: ['./dosen.component.css']
})
export class DosenComponent {
  activeFilter: string = 'all';

  // Data statistik dosen
  stats = [
    { label: 'Dosen Tetap', value: 45, icon: '👨‍🏫' },
    { label: 'Doktor (S3)', value: 12, icon: '🎓' },
    { label: 'Magister (S2)', value: 33, icon: '📚' },
    { label: 'Dosen Luar Biasa', value: 15, icon: '👔' }
  ];

  // Data dosen informatika
  dosenInformatika: Dosen[] = [
    {
      nama: 'Dr. Ir. Eko Prasetyo, M.Kom.',
      nidn: '0712345678',
      jabatan: 'Ketua Program Studi',
      prodi: 'informatika',
      pendidikan: 'S3 Ilmu Komputer',
      expertise: ['Kecerdasan Buatan', 'Machine Learning', 'Deep Learning'],
      email: 'eko.prasetyo@polinema.ac.id',
      scholar: '#'
    },
    {
      nama: 'Rina Wulandari, S.Kom., M.T.',
      nidn: '0723456789',
      jabatan: 'Sekretaris Program Studi',
      prodi: 'informatika',
      pendidikan: 'S2 Teknik Informatika',
      expertise: ['Basis Data', 'Data Mining', 'Big Data'],
      email: 'rina.wulandari@polinema.ac.id',
      scholar: '#'
    },
    {
      nama: 'Ahmad Fauzi, S.Kom., M.Kom.',
      nidn: '0734567890',
      jabatan: 'Dosen Tetap',
      prodi: 'informatika',
      pendidikan: 'S2 Ilmu Komputer',
      expertise: ['Jaringan Komputer', 'Keamanan Siber', 'Cloud Computing'],
      email: 'ahmad.fauzi@polinema.ac.id',
      scholar: '#'
    },
    {
      nama: 'Dr. Wahyu Hidayat, S.Kom., M.Cs.',
      nidn: '0745678901',
      jabatan: 'Dosen Tetap',
      prodi: 'informatika',
      pendidikan: 'S3 Computer Science',
      expertise: ['Pemrograman', 'Rekayasa Perangkat Lunak', 'Software Architecture'],
      email: 'wahyu.hidayat@polinema.ac.id',
      scholar: '#'
    },
    {
      nama: 'Siti Nurhaliza, S.Kom., M.Kom.',
      nidn: '0756789012',
      jabatan: 'Dosen Tetap',
      prodi: 'informatika',
      pendidikan: 'S2 Sistem Informasi',
      expertise: ['Sistem Informasi', 'E-Business', 'ERP'],
      email: 'siti.nurhaliza@polinema.ac.id',
      scholar: '#'
    }
  ];

  // Data dosen akuntansi
  dosenAkuntansi: Dosen[] = [
    {
      nama: 'Dr. Hj. Nurul Hidayah, S.E., M.Ak.',
      nidn: '0767890123',
      jabatan: 'Ketua Program Studi',
      prodi: 'akuntansi',
      pendidikan: 'S3 Ilmu Akuntansi',
      expertise: ['Akuntansi Keuangan', 'Teori Akuntansi', 'IFRS'],
      email: 'nurul.hidayah@polinema.ac.id',
      scholar: '#'
    },
    {
      nama: 'Agus Setiawan, S.E., M.M.',
      nidn: '0778901234',
      jabatan: 'Sekretaris Program Studi',
      prodi: 'akuntansi',
      pendidikan: 'S2 Manajemen',
      expertise: ['Akuntansi Manajemen', 'Akuntansi Biaya', 'Cost Analysis'],
      email: 'agus.setiawan@polinema.ac.id',
      scholar: '#'
    },
    {
      nama: 'Dr. Siti Aminah, S.E., M.Si., Ak.',
      nidn: '0789012345',
      jabatan: 'Dosen Tetap',
      prodi: 'akuntansi',
      pendidikan: 'S3 Akuntansi',
      expertise: ['Auditing', 'Akuntansi Sektor Publik', 'Fraud Examination'],
      email: 'siti.aminah@polinema.ac.id',
      scholar: '#'
    },
    {
      nama: 'Bambang Prakoso, S.E., M.Ak., BKP',
      nidn: '0790123456',
      jabatan: 'Dosen Tetap',
      prodi: 'akuntansi',
      pendidikan: 'S2 Akuntansi',
      expertise: ['Perpajakan', 'Tax Planning', 'Tax Compliance'],
      email: 'bambang.prakoso@polinema.ac.id',
      scholar: '#'
    },
    {
      nama: 'Dewi Kartini, S.E., M.Ak.',
      nidn: '0701234567',
      jabatan: 'Dosen Tetap',
      prodi: 'akuntansi',
      pendidikan: 'S2 Akuntansi',
      expertise: ['Sistem Informasi Akuntansi', 'Komputer Akuntansi', 'Accounting Software'],
      email: 'dewi.kartini@polinema.ac.id',
      scholar: '#'
    }
  ];

  // Data dosen manajemen
  dosenManajemen: Dosen[] = [
    {
      nama: 'Dr. Bambang Wijaya, S.E., M.M.',
      nidn: '0712345670',
      jabatan: 'Ketua Program Studi',
      prodi: 'manajemen',
      pendidikan: 'S3 Manajemen',
      expertise: ['Manajemen Strategik', 'Manajemen Keuangan', 'Corporate Strategy'],
      email: 'bambang.wijaya@polinema.ac.id',
      scholar: '#'
    },
    {
      nama: 'Sari Indah, S.E., M.M.',
      nidn: '0723456781',
      jabatan: 'Sekretaris Program Studi',
      prodi: 'manajemen',
      pendidikan: 'S2 Manajemen',
      expertise: ['Manajemen Pemasaran', 'Perilaku Konsumen', 'Digital Marketing'],
      email: 'sari.indah@polinema.ac.id',
      scholar: '#'
    },
    {
      nama: 'Dr. Hendra Kurniawan, S.E., M.M.',
      nidn: '0734567892',
      jabatan: 'Dosen Tetap',
      prodi: 'manajemen',
      pendidikan: 'S3 Manajemen SDM',
      expertise: ['Manajemen SDM', 'Perilaku Organisasi', 'Leadership'],
      email: 'hendra.kurniawan@polinema.ac.id',
      scholar: '#'
    },
    {
      nama: 'Ratna Dewi, S.E., M.M.',
      nidn: '0745678903',
      jabatan: 'Dosen Tetap',
      prodi: 'manajemen',
      pendidikan: 'S2 Manajemen',
      expertise: ['Manajemen Operasional', 'Supply Chain Management', 'Lean Manufacturing'],
      email: 'ratna.dewi@polinema.ac.id',
      scholar: '#'
    },
    {
      nama: 'Muhammad Rizki, S.E., M.M.',
      nidn: '0756789014',
      jabatan: 'Dosen Tetap',
      prodi: 'manajemen',
      pendidikan: 'S2 Manajemen Bisnis',
      expertise: ['Entrepreneurship', 'Business Development', 'Startup Management'],
      email: 'muhammad.rizki@polinema.ac.id',
      scholar: '#'
    }
  ];

  get filteredDosen(): Dosen[] {
    if (this.activeFilter === 'all') {
      return [...this.dosenInformatika, ...this.dosenAkuntansi, ...this.dosenManajemen];
    } else if (this.activeFilter === 'informatika') {
      return this.dosenInformatika;
    } else if (this.activeFilter === 'akuntansi') {
      return this.dosenAkuntansi;
    } else if (this.activeFilter === 'manajemen') {
      return this.dosenManajemen;
    }
    return [];
  }

  setFilter(filter: string): void {
    this.activeFilter = filter;
  }
}
