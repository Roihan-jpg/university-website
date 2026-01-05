import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface HKIType {
  icon: string;
  nama: string;
  deskripsi: string;
  durasi: string;
  color: string;
}

interface Service {
  icon: string;
  nama: string;
  deskripsi: string;
}

interface RegistrationStep {
  step: number;
  title: string;
  description: string;
  duration: string;
}

interface Requirement {
  kategori: string;
  items: string[];
}

interface Achievement {
  icon: string;
  number: string;
  label: string;
}

@Component({
  selector: 'app-sentra-ki',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sentra-KI.component.html',
  styleUrls: ['./sentra-KI.component.css']
})
export class SentraKIComponent {
  // Jenis HKI
  hkiTypes: HKIType[] = [
    {
      icon: '©️',
      nama: 'Hak Cipta',
      deskripsi: 'Perlindungan terhadap karya seni, sastra, musik, dan karya kreatif lainnya',
      durasi: 'Seumur hidup + 70 tahun',
      color: '#3B82F6'
    },
    {
      icon: '®️',
      nama: 'Merek',
      deskripsi: 'Perlindungan nama, logo, atau simbol yang membedakan produk/jasa',
      durasi: '10 tahun (dapat diperpanjang)',
      color: '#10B981'
    },
    {
      icon: '⚙️',
      nama: 'Paten',
      deskripsi: 'Perlindungan terhadap penemuan teknologi dan inovasi produk',
      durasi: '20 tahun',
      color: '#F59E0B'
    },
    {
      icon: '🎨',
      nama: 'Desain Industri',
      deskripsi: 'Perlindungan terhadap bentuk, konfigurasi, atau komposisi garis/warna',
      durasi: '10 tahun',
      color: '#8B5CF6'
    },
    {
      icon: '🔐',
      nama: 'Rahasia Dagang',
      deskripsi: 'Perlindungan informasi yang bersifat rahasia dan bernilai ekonomi',
      durasi: 'Selama dirahasiakan',
      color: '#EF4444'
    },
    {
      icon: '🌱',
      nama: 'Desain Tata Letak Sirkuit Terpadu',
      deskripsi: 'Perlindungan desain tata letak sirkuit elektronik',
      durasi: '10 tahun',
      color: '#06B6D4'
    }
  ];

  // Layanan
  services: Service[] = [
    {
      icon: '📝',
      nama: 'Konsultasi HKI',
      deskripsi: 'Konsultasi gratis mengenai jenis HKI yang sesuai dengan karya Anda dan prosedur pendaftaran.'
    },
    {
      icon: '📋',
      nama: 'Pendampingan Pendaftaran',
      deskripsi: 'Bantuan dalam mengisi formulir dan melengkapi dokumen persyaratan pendaftaran HKI.'
    },
    {
      icon: '🔍',
      nama: 'Penelusuran HKI',
      deskripsi: 'Penelusuran database HKI untuk memastikan karya Anda belum terdaftar sebelumnya.'
    },
    {
      icon: '📚',
      nama: 'Edukasi & Sosialisasi',
      deskripsi: 'Workshop, seminar, dan pelatihan tentang pentingnya dan cara melindungi HKI.'
    },
    {
      icon: '⚖️',
      nama: 'Konsultasi Hukum HKI',
      deskripsi: 'Bantuan konsultasi hukum terkait pelanggaran dan perlindungan hak kekayaan intelektual.'
    },
    {
      icon: '📄',
      nama: 'Pengurusan Sertifikat',
      deskripsi: 'Membantu proses pengurusan hingga mendapatkan sertifikat HKI dari Kemenkumham.'
    }
  ];

  // Proses Pendaftaran
  registrationSteps: RegistrationStep[] = [
    {
      step: 1,
      title: 'Konsultasi & Penelusuran',
      description: 'Konsultasi jenis HKI dan penelusuran database untuk memastikan belum terdaftar',
      duration: '1-3 hari'
    },
    {
      step: 2,
      title: 'Persiapan Dokumen',
      description: 'Menyiapkan formulir dan kelengkapan dokumen sesuai jenis HKI',
      duration: '3-7 hari'
    },
    {
      step: 3,
      title: 'Pengajuan Permohonan',
      description: 'Submit permohonan online ke DJKI Kemenkumham RI',
      duration: '1 hari'
    },
    {
      step: 4,
      title: 'Pemeriksaan Formalitas',
      description: 'DJKI memeriksa kelengkapan administrasi dan persyaratan dokumen',
      duration: '14-30 hari'
    },
    {
      step: 5,
      title: 'Pemeriksaan Substantif',
      description: 'Pemeriksaan kebaruan dan kelayakan HKI oleh pemeriksa',
      duration: '6-18 bulan'
    },
    {
      step: 6,
      title: 'Pengumuman',
      description: 'Publikasi permohonan dalam Berita Resmi untuk masa sanggahan',
      duration: '3 bulan'
    },
    {
      step: 7,
      title: 'Penerbitan Sertifikat',
      description: 'Sertifikat HKI diterbitkan dan dapat diambil',
      duration: '30 hari'
    }
  ];

  // Persyaratan Umum
  requirements: Requirement[] = [
    {
      kategori: 'Hak Cipta',
      items: [
        'Formulir permohonan',
        'Surat kuasa (jika diwakilkan)',
        'Contoh ciptaan (buku, musik, software, dll)',
        'Surat pernyataan keaslian',
        'KTP & NPWP pemohon'
      ]
    },
    {
      kategori: 'Merek',
      items: [
        'Formulir permohonan',
        'Label merek (10 lembar ukuran 4x4 cm)',
        'Daftar jenis barang/jasa',
        'Surat kuasa (jika diwakilkan)',
        'KTP & NPWP pemohon',
        'SIUP/Akta pendirian (badan usaha)'
      ]
    },
    {
      kategori: 'Paten',
      items: [
        'Formulir permohonan',
        'Deskripsi lengkap invensi',
        'Klaim paten',
        'Abstrak invensi',
        'Gambar teknik (jika ada)',
        'Surat kuasa (jika diwakilkan)',
        'KTP & NPWP pemohon'
      ]
    },
    {
      kategori: 'Desain Industri',
      items: [
        'Formulir permohonan',
        'Gambar/foto desain (6 sisi)',
        'Uraian desain',
        'Surat kuasa (jika diwakilkan)',
        'KTP & NPWP pemohon'
      ]
    }
  ];

  // Pencapaian
  achievements: Achievement[] = [
    { icon: '📜', number: '150+', label: 'HKI Terdaftar' },
    { icon: '👥', number: '500+', label: 'Konsultasi/Tahun' },
    { icon: '🎓', number: '1000+', label: 'Peserta Workshop' },
    { icon: '⭐', number: '5', label: 'Tahun Beroperasi' }
  ];

  // Biaya (estimasi)
  fees = {
    hakCipta: 'Rp 200.000 - Rp 500.000',
    merek: 'Rp 1.800.000 - Rp 2.500.000',
    paten: 'Rp 2.000.000 - Rp 5.000.000',
    desainIndustri: 'Rp 1.200.000 - Rp 2.000.000'
  };

  // FAQ
  faqs = [
    {
      question: 'Berapa lama proses pendaftaran HKI?',
      answer: 'Waktu pendaftaran bervariasi: Hak Cipta (2-4 bulan), Merek (8-12 bulan), Paten (18-36 bulan), Desain Industri (6-12 bulan).'
    },
    {
      question: 'Apakah mahasiswa bisa mendaftar HKI gratis?',
      answer: 'Ya, mahasiswa dan dosen dapat mengajukan keringanan biaya pendaftaran HKI melalui program Kemenkumham.'
    },
    {
      question: 'Apa yang dilindungi oleh Hak Cipta?',
      answer: 'Hak Cipta melindungi karya seni, sastra, musik, software, buku, film, dan karya kreatif lainnya.'
    }
  ];

  // Active FAQ
  activeFaq: number | null = null;

  toggleFaq(index: number): void {
    this.activeFaq = this.activeFaq === index ? null : index;
  }
}
