import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-kurikulum',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './kurikulum.component.html',
  styleUrls: ['./kurikulum.component.css']
})
export class KurikulumComponent {
  // Data kurikulum per semester
  semester1 = [
    { kode: 'MK001', nama: 'Pendidikan Agama', sks: 2, jenis: 'Wajib' },
    { kode: 'MK002', nama: 'Pendidikan Pancasila', sks: 2, jenis: 'Wajib' },
    { kode: 'MK003', nama: 'Bahasa Indonesia', sks: 2, jenis: 'Wajib' },
    { kode: 'MK004', nama: 'Matematika Dasar', sks: 3, jenis: 'Wajib' },
    { kode: 'MK005', nama: 'Algoritma dan Pemrograman', sks: 4, jenis: 'Wajib' },
    { kode: 'MK006', nama: 'Pengantar Teknologi Informasi', sks: 3, jenis: 'Wajib' }
  ];

  semester2 = [
    { kode: 'MK007', nama: 'Pendidikan Kewarganegaraan', sks: 2, jenis: 'Wajib' },
    { kode: 'MK008', nama: 'Bahasa Inggris', sks: 2, jenis: 'Wajib' },
    { kode: 'MK009', nama: 'Statistika', sks: 3, jenis: 'Wajib' },
    { kode: 'MK010', nama: 'Pemrograman Berorientasi Objek', sks: 4, jenis: 'Wajib' },
    { kode: 'MK011', nama: 'Basis Data', sks: 4, jenis: 'Wajib' },
    { kode: 'MK012', nama: 'Sistem Digital', sks: 3, jenis: 'Wajib' }
  ];

  semester3 = [
    { kode: 'MK013', nama: 'Struktur Data', sks: 4, jenis: 'Wajib' },
    { kode: 'MK014', nama: 'Pemrograman Web', sks: 4, jenis: 'Wajib' },
    { kode: 'MK015', nama: 'Jaringan Komputer', sks: 3, jenis: 'Wajib' },
    { kode: 'MK016', nama: 'Sistem Operasi', sks: 3, jenis: 'Wajib' },
    { kode: 'MK017', nama: 'Interaksi Manusia dan Komputer', sks: 3, jenis: 'Wajib' },
    { kode: 'MK018', nama: 'Kewirausahaan', sks: 2, jenis: 'Wajib' }
  ];

  semester4 = [
    { kode: 'MK019', nama: 'Rekayasa Perangkat Lunak', sks: 4, jenis: 'Wajib' },
    { kode: 'MK020', nama: 'Pemrograman Mobile', sks: 4, jenis: 'Wajib' },
    { kode: 'MK021', nama: 'Keamanan Sistem Informasi', sks: 3, jenis: 'Wajib' },
    { kode: 'MK022', nama: 'Manajemen Basis Data', sks: 3, jenis: 'Wajib' },
    { kode: 'MK023', nama: 'Kecerdasan Buatan', sks: 3, jenis: 'Pilihan' },
    { kode: 'MK024', nama: 'Data Mining', sks: 3, jenis: 'Pilihan' }
  ];

  // CPL (Capaian Pembelajaran Lulusan)
  cplList = [
    {
      kategori: 'Sikap',
      items: [
        'Bertakwa kepada Tuhan Yang Maha Esa dan mampu menunjukkan sikap religius',
        'Menjunjung tinggi nilai kemanusiaan dalam menjalankan tugas',
        'Berperan sebagai warga negara yang bangga dan cinta tanah air',
        'Berkontribusi dalam peningkatan mutu kehidupan bermasyarakat'
      ]
    },
    {
      kategori: 'Pengetahuan',
      items: [
        'Menguasai konsep teoritis bidang pengetahuan teknologi informasi',
        'Menguasai prinsip dan teknik perancangan sistem informasi',
        'Menguasai konsep algoritma dan pemrograman',
        'Menguasai konsep basis data dan manajemen data'
      ]
    },
    {
      kategori: 'Keterampilan Umum',
      items: [
        'Mampu menerapkan pemikiran logis, kritis, sistematis, dan inovatif',
        'Mampu bekerja sama dan memiliki kepekaan sosial',
        'Mampu berkomunikasi secara efektif',
        'Mampu melakukan pembelajaran sepanjang hayat'
      ]
    },
    {
      kategori: 'Keterampilan Khusus',
      items: [
        'Mampu merancang dan mengembangkan aplikasi berbasis web dan mobile',
        'Mampu merancang dan mengelola basis data',
        'Mampu menganalisis dan merancang sistem informasi',
        'Mampu menerapkan keamanan sistem informasi'
      ]
    }
  ];

  // MBKM Programs
  mbkmPrograms = [
    {
      icon: '🏢',
      title: 'Magang/Praktik Kerja',
      description: 'Program magang di industri untuk pengalaman kerja nyata selama 1-2 semester'
    },
    {
      icon: '🎓',
      title: 'Studi Independen',
      description: 'Belajar mandiri di luar kampus dengan bimbingan dosen dan praktisi'
    },
    {
      icon: '🚀',
      title: 'Proyek Kemanusiaan',
      description: 'Pengabdian masyarakat melalui proyek teknologi untuk membantu komunitas'
    },
    {
      icon: '🌏',
      title: 'Pertukaran Mahasiswa',
      description: 'Program exchange dengan perguruan tinggi dalam/luar negeri'
    },
    {
      icon: '💡',
      title: 'Wirausaha',
      description: 'Membangun startup teknologi dengan pendampingan dari mentor berpengalaman'
    },
    {
      icon: '🔬',
      title: 'Riset/Penelitian',
      description: 'Terlibat dalam proyek penelitian bersama dosen dan industri'
    }
  ];

  getTotalSKS(semester: any[]): number {
    return semester.reduce((total, mk) => total + mk.sks, 0);
  }
}
