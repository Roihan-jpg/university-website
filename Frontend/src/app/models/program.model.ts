// src/app/models/program.model.ts

export interface CareerProspect {
  id?: number;
  title: string;
  description: string;
  image: string;
}

export interface Partner {
  id?: number;
  name: string;
  industry: string;
  jobTypes: string;
  description: string;
}

export interface Activity {
  id?: number;
  title: string;
  image: string;
  description: string;
}

// FIXED: Match dengan backend Entity
export interface NewsEvent {
  id: number;
  title: string;
  category: string; // 'news' atau 'event'
  date: string;
  shortDescription: string; // BUKAN description
  content?: string;
  image?: string;
  author?: string;
  isPublished: boolean;
  views?: number;
  createdAt?: string;
}

export interface Curriculum {
  id?: number;
  semester: number;
  mataKuliah: string[];
  sks: number;
}

export interface Lecturer {
  id?: number;
  nama: string;
  gelar: string[];
  jabatan: string;
  bidangKeahlian: string[];
  photo?: string;
}

export interface Facility {
  id?: number;
  nama: string;
  jenis: string;
  deskripsi: string;
  image?: string;
}

export interface Contact {
  id?: number;
  email: string;
  telepon: string;
  lokasi: string;
  website?: string;
}

export interface Program {
  // Basic Info
  id: number;
  name: string;
  kodeProdi?: string;
  degree: string;
  jenjang?: 'D3' | 'D4';
  duration: string;
  credits: number;
  tuition: string;
  
  // Description
  description: string;
  fullDescription?: string;
  
  // Media
  image: string;
  
  // Classification
  field: string;
  jurusan?: string;
  akreditasi?: string;
  
  // Stats
  rating: number;
  students: number;
  employmentRate: number;
  
  // Vision & Mission
  visi?: string;
  misi?: string[];
  tujuan?: string[];
  profilLulusan?: string;
  
  // Features
  highlights: string[];
  
  // Career (simple string array for backward compatibility)
  careers: string[];
  
  // Career Prospects (detailed with images)
  careerProspects?: CareerProspect[];
  
  // Partners & Industry
  partners?: Partner[];
  
  // Activities
  activities?: Activity[];
  
  // News & Events
  news?: NewsEvent[];
  
  // Academic
  strukturKurikulum?: Curriculum[];
  dosen?: Lecturer[];
  
  // Facilities
  fasilitas?: Facility[];
  
  // Contact
  kontak?: Contact;
}