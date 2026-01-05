import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Beasiswa {
  nama: string;
  kategori: string;
  icon: string;
  deskripsi: string;
  manfaat: string[];
  syarat: string[];
  link: string;
  featured?: boolean;
}

@Component({
  selector: 'app-beasiswa',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './beasiswa.component.html',
  styleUrls: ['./beasiswa.component.css']
})
export class BeasiswaComponent {
  // Data beasiswa
  beasiswaList: Beasiswa[] = [
    {
      nama: 'KIP Kuliah',
      kategori: 'Pemerintah',
      icon: '🎓',
      deskripsi: 'Kartu Indonesia Pintar Kuliah untuk mahasiswa dari keluarga kurang mampu secara ekonomi.',
      manfaat: [
        'Bebas biaya pendaftaran',
        'Bebas UKT/SPP',
        'Bantuan biaya hidup Rp 700.000/bulan'
      ],
      syarat: [
        'Siswa SMA/SMK/MA/sederajat yang akan lulus tahun berjalan',
        'Memiliki potensi akademik baik',
        'Berasal dari keluarga kurang mampu',
        'Memiliki KIP atau terdaftar di DTKS'
      ],
      link: '#',
      featured: true
    },
    {
      nama: 'Beasiswa Prestasi Akademik',
      kategori: 'Internal',
      icon: '🏆',
      deskripsi: 'Beasiswa untuk mahasiswa dengan prestasi akademik luar biasa.',
      manfaat: [
        'Potongan UKT 25-100%',
        'Sertifikat penghargaan'
      ],
      syarat: [
        'IPK minimal 3.50',
        'Aktif dalam kegiatan akademik',
        'Tidak pernah mendapat sanksi akademik'
      ],
      link: '#'
    },
    {
      nama: 'Beasiswa Hafiz Quran',
      kategori: 'Internal',
      icon: '📖',
      deskripsi: 'Beasiswa untuk penghafal Al-Quran.',
      manfaat: [
        'Potongan UKT hingga 50%',
        'Fasilitas pembinaan tahfiz'
      ],
      syarat: [
        'Hafal minimal 10 juz',
        'Memiliki sertifikat tahfiz',
        'Lulus tes tahfiz'
      ],
      link: '#'
    },
    {
      nama: 'Beasiswa Atlet Berprestasi',
      kategori: 'Internal',
      icon: '⚽',
      deskripsi: 'Beasiswa untuk atlet dengan prestasi olahraga tingkat nasional/internasional.',
      manfaat: [
        'Potongan UKT 25-75%',
        'Fasilitas olahraga'
      ],
      syarat: [
        'Prestasi minimal tingkat provinsi',
        'Memiliki sertifikat/piagam',
        'Rekomendasi KONI/Pengurus Cabor'
      ],
      link: '#'
    },
    {
      nama: 'Beasiswa Bank Indonesia',
      kategori: 'Mitra',
      icon: '🏦',
      deskripsi: 'Beasiswa dari Bank Indonesia untuk mahasiswa berprestasi.',
      manfaat: [
        'Bantuan biaya pendidikan',
        'Pelatihan soft skill',
        'Networking dengan alumni penerima'
      ],
      syarat: [
        'IPK minimal 3.00',
        'Semester 3-7',
        'Aktif berorganisasi'
      ],
      link: '#'
    },
    {
      nama: 'Beasiswa Baznas',
      kategori: 'Mitra',
      icon: '🤲',
      deskripsi: 'Beasiswa dari Badan Amil Zakat Nasional untuk mahasiswa kurang mampu.',
      manfaat: [
        'Bantuan biaya pendidikan',
        'Pembinaan karakter'
      ],
      syarat: [
        'Berasal dari keluarga kurang mampu',
        'IPK minimal 2.75',
        'Aktif dalam kegiatan sosial'
      ],
      link: '#'
    }
  ];

  // Alur pendaftaran
  alurPendaftaran = [
    {
      step: 1,
      title: 'Cek Persyaratan',
      description: 'Pastikan memenuhi semua persyaratan beasiswa yang dipilih'
    },
    {
      step: 2,
      title: 'Siapkan Dokumen',
      description: 'Lengkapi semua dokumen yang dibutuhkan'
    },
    {
      step: 3,
      title: 'Daftar Online',
      description: 'Isi formulir pendaftaran melalui sistem online'
    },
    {
      step: 4,
      title: 'Seleksi Administrasi',
      description: 'Verifikasi kelengkapan dan keabsahan dokumen'
    },
    {
      step: 5,
      title: 'Wawancara',
      description: 'Wawancara dengan tim seleksi beasiswa'
    },
    {
      step: 6,
      title: 'Pengumuman',
      description: 'Hasil seleksi diumumkan melalui website dan email'
    }
  ];

  // Dokumen yang diperlukan
  dokumenList = [
    { icon: '📋', nama: 'Formulir pendaftaran' },
    { icon: '🪪', nama: 'Fotokopi KTP & KK' },
    { icon: '📄', nama: 'Transkrip nilai' },
    { icon: '📸', nama: 'Pas foto terbaru' },
    { icon: '💰', nama: 'SKTM (jika diperlukan)' },
    { icon: '🏆', nama: 'Sertifikat prestasi' },
    { icon: '✉️', nama: 'Surat rekomendasi' },
    { icon: '📝', nama: 'Essay motivasi' }
  ];
}
