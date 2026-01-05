import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

interface Gelombang {
  id: number;
  nama: string;
  periode: string;
  status: 'active' | 'upcoming' | 'closed';
  benefits: string[];
}

interface JalurPendaftaran {
  icon: string;
  nama: string;
  deskripsi: string;
}

interface ProdiPMB {
  icon: string;
  nama: string;
  akreditasi: string;
  kuota: number;
}

interface BiayaItem {
  nama: string;
  nominal: string;
  keterangan: string;
}

@Component({
  selector: 'app-admission',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule],
  templateUrl: './admissions.component.html',
  styleUrls: ['./admissions.component.css']
})
export class AdmissionComponent implements OnInit {
  // Form
  pmbForm!: FormGroup;
  isSubmitting = false;
  submitSuccess = false;
  submitError = false;
  errorMessage = '';

  // Data Gelombang
  gelombangList: Gelombang[] = [
    {
      id: 1,
      nama: 'Gelombang 1',
      periode: 'Januari - Maret 2025',
      status: 'active',
      benefits: ['Diskon UKT 20%', 'Bebas biaya SKS', 'Gratis jaket almamater']
    },
    {
      id: 2,
      nama: 'Gelombang 2',
      periode: 'April - Juni 2025',
      status: 'upcoming',
      benefits: ['Diskon UKT 15%', 'Gratis jaket almamater', '-']
    },
    {
      id: 3,
      nama: 'Gelombang 3',
      periode: 'Juli - Agustus 2025',
      status: 'upcoming',
      benefits: ['Diskon UKT 10%', '-', '-']
    }
  ];

  // Data Jalur Pendaftaran
  jalurList: JalurPendaftaran[] = [
    {
      icon: '🎓',
      nama: 'Jalur Reguler',
      deskripsi: 'Pendaftaran melalui seleksi mandiri dengan tes tertulis dan wawancara.'
    },
    {
      icon: '🏆',
      nama: 'Jalur Prestasi',
      deskripsi: 'Untuk siswa berprestasi akademik atau non-akademik.'
    },
    {
      icon: '🤝',
      nama: 'Jalur Kerjasama',
      deskripsi: 'Untuk siswa dari sekolah mitra ITB Widya Gama.'
    }
  ];

  // Alur Pendaftaran
  alurList: string[] = [
    'Registrasi Online',
    'Upload Berkas',
    'Bayar Pendaftaran',
    'Tes Seleksi',
    'Pengumuman',
    'Daftar Ulang'
  ];

  // Data Program Studi
  prodiList: ProdiPMB[] = [
    { icon: '💻', nama: 'S1 Informatika', akreditasi: 'B', kuota: 120 },
    { icon: '📊', nama: 'S1 Akuntansi', akreditasi: 'B', kuota: 150 },
    { icon: '📈', nama: 'S1 Manajemen', akreditasi: 'B', kuota: 150 },
    { icon: '🔧', nama: 'D3 Teknik Sipil', akreditasi: 'B', kuota: 80 },
    { icon: '🚗', nama: 'D4 Teknologi Otomotif', akreditasi: 'B', kuota: 60 }
  ];

  // Data Biaya
  biayaList: BiayaItem[] = [
    { nama: 'Biaya Pendaftaran', nominal: 'Rp 250.000', keterangan: 'Sekali bayar' },
    { nama: 'UKT Per Semester', nominal: 'Rp 3.500.000 - 5.000.000', keterangan: 'Sesuai golongan' },
    { nama: 'Biaya Wisuda', nominal: 'Rp 1.500.000', keterangan: 'Di akhir studi' }
  ];

  // Persyaratan
  persyaratanList: string[] = [
    'Ijazah/SKL SMA/SMK/MA sederajat',
    'Fotokopi rapor semester 1-5',
    'Fotokopi KTP dan Kartu Keluarga',
    'Pas foto 3x4 (4 lembar)',
    'Sertifikat prestasi (jika ada)'
  ];

  // Options untuk form
  tahunLulusOptions = ['2025', '2024', '2023', '2022', 'Lainnya'];
  prodiOptions = ['S1 Informatika', 'S1 Akuntansi', 'S1 Manajemen', 'D3 Teknik Sipil', 'D4 Teknologi Otomotif'];
  jalurOptions = ['Jalur Reguler', 'Jalur Prestasi', 'Jalur Kerjasama'];
  gelombangOptions = ['Gelombang 1 (Jan-Mar)', 'Gelombang 2 (Apr-Jun)', 'Gelombang 3 (Jul-Agt)'];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.pmbForm = this.fb.group({
      nama: ['', [Validators.required, Validators.minLength(3)]],
      nik: ['', [Validators.required, Validators.pattern(/^[0-9]{16}$/)]],
      email: ['', [Validators.required, Validators.email]],
      telp: ['', [Validators.required, Validators.pattern(/^[0-9]{10,13}$/)]],
      sekolah: ['', Validators.required],
      tahunLulus: ['', Validators.required],
      prodi1: ['', Validators.required],
      prodi2: [''],
      jalur: ['', Validators.required],
      gelombang: ['', Validators.required],
      alamat: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  onSubmit(): void {
    if (this.pmbForm.invalid) {
      // Mark all fields as touched to show validation errors
      Object.keys(this.pmbForm.controls).forEach(key => {
        this.pmbForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.isSubmitting = true;
    this.submitSuccess = false;
    this.submitError = false;

    // Simulate API call
    setTimeout(() => {
      // Here you would call your actual API
      // this.admissionService.submitForm(this.pmbForm.value).subscribe(...)
      
      console.log('Form submitted:', this.pmbForm.value);
      
      this.isSubmitting = false;
      this.submitSuccess = true;
      this.pmbForm.reset();
      
      // Scroll to success message
      document.getElementById('formSection')?.scrollIntoView({ behavior: 'smooth' });
    }, 2000);
  }

  // Helper untuk validasi
  isFieldInvalid(fieldName: string): boolean {
    const field = this.pmbForm.get(fieldName);
    return field ? field.invalid && field.touched : false;
  }

  getFieldError(fieldName: string): string {
    const field = this.pmbForm.get(fieldName);
    if (!field || !field.errors) return '';

    if (field.errors['required']) return 'Field ini wajib diisi';
    if (field.errors['email']) return 'Format email tidak valid';
    if (field.errors['minlength']) return `Minimal ${field.errors['minlength'].requiredLength} karakter`;
    if (field.errors['pattern']) {
      if (fieldName === 'nik') return 'NIK harus 16 digit angka';
      if (fieldName === 'telp') return 'No. HP harus 10-13 digit angka';
    }
    return 'Input tidak valid';
  }

  scrollToForm(): void {
    document.getElementById('formSection')?.scrollIntoView({ behavior: 'smooth' });
  }

  scrollToInfo(): void {
    document.getElementById('infoSection')?.scrollIntoView({ behavior: 'smooth' });
  }
}