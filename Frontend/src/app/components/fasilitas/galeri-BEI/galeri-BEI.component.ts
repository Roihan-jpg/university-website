import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Partner {
  nama: string;
  deskripsi: string;
  icon: string;
}

interface Facility {
  nama: string;
  deskripsi: string;
  icon: string;
}

interface Service {
  nama: string;
  deskripsi: string;
  icon: string;
}

interface Program {
  nama: string;
  deskripsi: string;
  jadwal: string;
}

interface GalleryImage {
  url: string;
  title: string;
  category: string;
  description?: string;
}

@Component({
  selector: 'app-galeri-bei',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './galeri-BEI.component.html',
  styleUrls: ['./galeri-BEI.component.css']
})
export class GaleriBEIComponent {
  // Mitra kerjasama
  partners: Partner[] = [
    {
      nama: 'Bursa Efek Indonesia',
      deskripsi: 'Penyedia infrastruktur perdagangan',
      icon: '📊'
    },
    {
      nama: 'PT Indo Premier Sekuritas',
      deskripsi: 'Anggota Bursa pendamping',
      icon: '🏦'
    },
    {
      nama: 'KSEI',
      deskripsi: 'Kustodian Sentral Efek Indonesia',
      icon: '📈'
    },
    {
      nama: 'OJK',
      deskripsi: 'Otoritas Jasa Keuangan',
      icon: '🏢'
    }
  ];

  // Fasilitas
  facilities: Facility[] = [
    { nama: '10 Unit Komputer Trading', deskripsi: 'Komputer dengan aplikasi trading online real-time', icon: '🖥️' },
    { nama: 'Running Text Display', deskripsi: 'Tampilan pergerakan harga saham real-time', icon: '📺' },
    { nama: 'TV Monitor', deskripsi: 'Siaran langsung berita pasar modal', icon: '📡' },
    { nama: 'Perpustakaan Mini', deskripsi: 'Koleksi buku dan jurnal pasar modal', icon: '📚' },
    { nama: 'Ruang Seminar', deskripsi: 'Kapasitas 50 orang untuk edukasi', icon: '🎤' },
    { nama: 'Layanan Pembukaan Rekening', deskripsi: 'Registrasi investor dengan modal minimal', icon: '📋' }
  ];

  // Layanan
  services: Service[] = [
    {
      nama: 'Edukasi Pasar Modal',
      deskripsi: 'Seminar, workshop, dan pelatihan tentang investasi saham, obligasi, dan reksa dana untuk mahasiswa dan masyarakat umum.',
      icon: '📖'
    },
    {
      nama: 'Pembukaan Rekening Efek',
      deskripsi: 'Layanan pembukaan rekening investasi dengan modal awal mulai dari Rp 100.000.',
      icon: '💼'
    },
    {
      nama: 'Simulasi Trading',
      deskripsi: 'Praktik trading menggunakan aplikasi simulasi sebelum melakukan transaksi nyata.',
      icon: '📊'
    },
    {
      nama: 'Konsultasi Investasi',
      deskripsi: 'Konsultasi dengan analis dan praktisi pasar modal tentang strategi investasi.',
      icon: '🎯'
    },
    {
      nama: 'Kompetisi Saham',
      deskripsi: 'Penyelenggaraan kompetisi trading saham untuk mahasiswa tingkat regional dan nasional.',
      icon: '🏆'
    }
  ];

  // Program kegiatan
  programs: Program[] = [
    {
      nama: 'Sekolah Pasar Modal (SPM)',
      deskripsi: 'Program edukasi dasar pasar modal untuk pemula. Dilaksanakan setiap bulan.',
      jadwal: 'Setiap Sabtu ke-2'
    },
    {
      nama: 'Capital Market Academy',
      deskripsi: 'Pelatihan intensif analisis teknikal dan fundamental untuk investor.',
      jadwal: 'Per Semester'
    },
    {
      nama: 'Stock Trading Competition',
      deskripsi: 'Kompetisi trading saham antar mahasiswa se-Jawa Timur.',
      jadwal: 'Tahunan'
    },
    {
      nama: 'Company Visit',
      deskripsi: 'Kunjungan ke perusahaan tercatat (emiten) di Bursa Efek Indonesia.',
      jadwal: 'Per Semester'
    }
  ];

  // Statistik
  stats = [
    { label: 'Investor Terdaftar', value: '500+', icon: '👥' },
    { label: 'Seminar/Tahun', value: '50+', icon: '📅' },
    { label: 'Peserta Edukasi', value: '2000+', icon: '🎓' },
    { label: 'Tahun Beroperasi', value: '5', icon: '⭐' }
  ];

  // Gallery Images - Fokus utama!
  galleryImages: GalleryImage[] = [
    // Kegiatan Trading
    { url: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800', title: 'Ruang Trading BEI', category: 'Fasilitas', description: 'Ruang trading dengan 10 unit komputer' },
    { url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800', title: 'Monitor Real-time', category: 'Fasilitas', description: 'Layar monitor pergerakan saham' },
    { url: 'https://images.unsplash.com/photo-1559526324-593bc073d938?w=800', title: 'Seminar Pasar Modal', category: 'Kegiatan', description: 'Sekolah Pasar Modal untuk pemula' },
    { url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800', title: 'Workshop Investasi', category: 'Kegiatan', description: 'Pelatihan analisis fundamental' },
    { url: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800', title: 'Sesi Konsultasi', category: 'Kegiatan', description: 'Konsultasi dengan praktisi pasar modal' },
    { url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800', title: 'Trading Session', category: 'Kegiatan', description: 'Praktik trading real-time' },
    { url: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800', title: 'Kompetisi Trading', category: 'Kompetisi', description: 'Stock trading competition 2024' },
    { url: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800', title: 'Pembukaan Rekening', category: 'Layanan', description: 'Pendaftaran investor pemula' },
    { url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800', title: 'Tim Eduator BEI', category: 'Tim', description: 'Tim edukator pasar modal' },
    { url: 'https://images.unsplash.com/photo-1434626881859-194d67b2b86f?w=800', title: 'Library Corner', category: 'Fasilitas', description: 'Perpustakaan mini pasar modal' },
    { url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800', title: 'Ruang Seminar', category: 'Fasilitas', description: 'Ruang seminar kapasitas 50 orang' },
    { url: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800', title: 'Company Visit', category: 'Kegiatan', description: 'Kunjungan ke perusahaan emiten' }
  ];

  // Filter categories
  categories = ['Semua', 'Fasilitas', 'Kegiatan', 'Kompetisi', 'Layanan', 'Tim'];
  activeCategory = 'Semua';

  // Lightbox state
  lightboxOpen = false;
  lightboxImage: GalleryImage | null = null;
  lightboxIndex = 0;

  // Set active category
  setCategory(category: string): void {
    this.activeCategory = category;
  }

  // Get filtered images
  getFilteredImages(): GalleryImage[] {
    if (this.activeCategory === 'Semua') {
      return this.galleryImages;
    }
    return this.galleryImages.filter(img => img.category === this.activeCategory);
  }

  // Open lightbox
  openLightbox(image: GalleryImage, index: number): void {
    this.lightboxImage = image;
    this.lightboxIndex = index;
    this.lightboxOpen = true;
    document.body.style.overflow = 'hidden'; // Prevent scroll
  }

  // Close lightbox
  closeLightbox(): void {
    this.lightboxOpen = false;
    this.lightboxImage = null;
    document.body.style.overflow = 'auto';
  }

  // Next image
  nextImage(): void {
    const filtered = this.getFilteredImages();
    this.lightboxIndex = (this.lightboxIndex + 1) % filtered.length;
    this.lightboxImage = filtered[this.lightboxIndex];
  }

  // Previous image
  prevImage(): void {
    const filtered = this.getFilteredImages();
    this.lightboxIndex = this.lightboxIndex === 0 ? filtered.length - 1 : this.lightboxIndex - 1;
    this.lightboxImage = filtered[this.lightboxIndex];
  }
}
