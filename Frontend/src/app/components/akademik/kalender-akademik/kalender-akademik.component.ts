import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-kalender-akademik',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './kalender-akademik.component.html',
  styleUrls: ['./kalender-akademik.component.css']
})
export class KalenderAkademikComponent {
  // Data kalender akademik
  kalenderGanjil = [
    { kegiatan: 'Persiapan dan Penyusunan Jadwal', tanggal: '8 - 12 Juli 2024' },
    { kegiatan: 'Pengisian KRS Online', tanggal: '15 - 19 Juli 2024' },
    { kegiatan: 'Masa Perkuliahan', tanggal: '22 Juli - 16 November 2024' },
    { kegiatan: 'Ujian Tengah Semester (UTS)', tanggal: '9 - 14 September 2024' },
    { kegiatan: 'Ujian Akhir Semester (UAS)', tanggal: '18 - 23 November 2024' },
    { kegiatan: 'Libur Semester Ganjil', tanggal: '25 November - 6 Desember 2024' }
  ];

  kalenderGenap = [
    { kegiatan: 'Persiapan dan Penyusunan Jadwal', tanggal: '9 - 13 Desember 2024' },
    { kegiatan: 'Pengisian KRS Online', tanggal: '16 - 20 Desember 2024' },
    { kegiatan: 'Masa Perkuliahan', tanggal: '6 Januari - 10 Mei 2025' },
    { kegiatan: 'Ujian Tengah Semester (UTS)', tanggal: '3 - 8 Maret 2025' },
    { kegiatan: 'Ujian Akhir Semester (UAS)', tanggal: '12 - 17 Mei 2025' },
    { kegiatan: 'Libur Semester Genap', tanggal: '19 Mei - 30 Juni 2025' }
  ];

  hariLibur = [
    { nama: 'Tahun Baru 2025', tanggal: '1 Januari 2025', jenis: 'Nasional' },
    { nama: 'Tahun Baru Imlek', tanggal: '29 Januari 2025', jenis: 'Nasional' },
    { nama: 'Isra Mi\'raj Nabi Muhammad SAW', tanggal: '27 Januari 2025', jenis: 'Nasional' },
    { nama: 'Hari Raya Nyepi', tanggal: '29 Maret 2025', jenis: 'Nasional' },
    { nama: 'Wafat Isa Al-Masih', tanggal: '18 April 2025', jenis: 'Nasional' },
    { nama: 'Hari Buruh Internasional', tanggal: '1 Mei 2025', jenis: 'Nasional' },
    { nama: 'Kenaikan Isa Al-Masih', tanggal: '29 Mei 2025', jenis: 'Nasional' },
    { nama: 'Hari Raya Idul Fitri', tanggal: '30-31 Maret 2025', jenis: 'Nasional' },
    { nama: 'Hari Lahir Pancasila', tanggal: '1 Juni 2025', jenis: 'Nasional' },
    { nama: 'Hari Raya Waisak', tanggal: '12 Mei 2025', jenis: 'Nasional' }
  ];
}
