import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Program {
  nama: string;
  deskripsi: string;
  icon: string;
  kategori: string;
}

interface Kegiatan {
  judul: string;
  tanggal: string;
  lokasi: string;
  peserta: number;
  kategori: string;
  image?: string;
}

@Component({
  selector: 'app-pengabdian-masyarakat',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pengabdian-masyarakat.component.html',
  styleUrls: ['./pengabdian-masyarakat.component.css']
})
export class PengabdianMasyarakatComponent {
  // Program unggulan
  programs: Program[] = [
    {
      nama: 'Desa Binaan',
      deskripsi: 'Program pembinaan desa untuk meningkatkan kesejahteraan masyarakat melalui pelatihan dan pendampingan UMKM.',
      icon: '🏘️',
      kategori: 'Pemberdayaan'
    },
    {
      nama: 'Literasi Digital',
      deskripsi: 'Pelatihan komputer dan internet untuk masyarakat umum dan pelaku UMKM agar melek teknologi.',
      icon: '💻',
      kategori: 'Teknologi'
    },
    {
      nama: 'Pelatihan Akuntansi UMKM',
      deskripsi: 'Pendampingan pembukuan dan laporan keuangan untuk usaha kecil menengah.',
      icon: '📊',
      kategori: 'Ekonomi'
    },
    {
      nama: 'KKN Tematik',
      deskripsi: 'Kuliah Kerja Nyata mahasiswa dengan tema khusus sesuai kebutuhan masyarakat.',
      icon: '🎓',
      kategori: 'Pendidikan'
    },
    {
      nama: 'Pelatihan Kewirausahaan',
      deskripsi: 'Workshop dan pendampingan untuk calon entrepreneur dan pelaku UMKM.',
      icon: '💡',
      kategori: 'Ekonomi'
    },
    {
      nama: 'Penyuluhan Pajak',
      deskripsi: 'Edukasi perpajakan untuk UMKM dan wajib pajak pribadi.',
      icon: '🧾',
      kategori: 'Ekonomi'
    },
    {
      nama: 'Pelatihan Website & E-Commerce',
      deskripsi: 'Pembuatan website dan toko online untuk UMKM.',
      icon: '🌐',
      kategori: 'Teknologi'
    },
    {
      nama: 'Pendampingan Digital Marketing',
      deskripsi: 'Strategi pemasaran digital dan media sosial untuk produk UMKM.',
      icon: '📱',
      kategori: 'Teknologi'
    }
  ];

  // Statistik pengabdian
  stats = [
    { label: 'Desa Dampingan', value: '25', icon: '🏘️' },
    { label: 'Kegiatan/Tahun', value: '50+', icon: '📅' },
    { label: 'Penerima Manfaat', value: '5000+', icon: '👥' },
    { label: 'UMKM Dibina', value: '100+', icon: '🏪' }
  ];

  // Kegiatan terbaru
  kegiatanList: Kegiatan[] = [
    {
      judul: 'Pelatihan Pembukuan Sederhana untuk UMKM Desa Pronojiwo',
      tanggal: '15 November 2024',
      lokasi: 'Balai Desa Pronojiwo',
      peserta: 45,
      kategori: 'Ekonomi'
    },
    {
      judul: 'Workshop Digital Marketing untuk Pelaku UMKM Lumajang',
      tanggal: '8 November 2024',
      lokasi: 'Aula PSDKU Polinema Lumajang',
      peserta: 60,
      kategori: 'Teknologi'
    },
    {
      judul: 'Penyuluhan Pajak UMKM dan E-Filing',
      tanggal: '22 Oktober 2024',
      lokasi: 'Pendopo Kabupaten Lumajang',
      peserta: 80,
      kategori: 'Ekonomi'
    },
    {
      judul: 'Pelatihan Pembuatan Website Toko Online Gratis',
      tanggal: '10 Oktober 2024',
      lokasi: 'Lab Komputer PSDKU Polinema',
      peserta: 30,
      kategori: 'Teknologi'
    },
    {
      judul: 'KKN Tematik: Digitalisasi UMKM Kecamatan Tempeh',
      tanggal: '1-30 September 2024',
      lokasi: 'Kecamatan Tempeh, Lumajang',
      peserta: 40,
      kategori: 'Pendidikan'
    }
  ];

  // Mitra kerjasama
  mitra = [
    { nama: 'Pemerintah Kabupaten Lumajang', icon: '🏛️' },
    { nama: 'Dinas Koperasi dan UMKM', icon: '🏢' },
    { nama: 'Kamar Dagang dan Industri (KADIN)', icon: '🏭' },
    { nama: 'Bank Indonesia Perwakilan Jember', icon: '🏦' },
    { nama: 'Rumah BUMN Lumajang', icon: '🏪' },
    { nama: 'Komunitas UMKM Lumajang', icon: '👥' }
  ];

  // Area fokus pengabdian
  areaFokus = [
    {
      judul: 'Pemberdayaan Ekonomi',
      deskripsi: 'Meningkatkan kapasitas UMKM melalui pelatihan manajemen, keuangan, dan pemasaran',
      icon: '💰'
    },
    {
      judul: 'Transformasi Digital',
      deskripsi: 'Membantu masyarakat dan UMKM beradaptasi dengan teknologi digital',
      icon: '🚀'
    },
    {
      judul: 'Pendidikan & Pelatihan',
      deskripsi: 'Memberikan pelatihan dan workshop untuk meningkatkan keterampilan masyarakat',
      icon: '📚'
    },
    {
      judul: 'Pengembangan Desa',
      deskripsi: 'Program pembinaan desa untuk pembangunan berkelanjutan',
      icon: '🌾'
    }
  ];
}
