# 🎓 University Management System Frontend

Ini adalah proyek frontend untuk University Management System, yang berfungsi sebagai antarmuka pengguna (UI) untuk berinteraksi dengan backend. Dibangun dengan Angular, aplikasi ini menyediakan portal untuk mahasiswa, dosen, dan admin.

## 🛠️ Tech Stack

- **Framework**: Angular 17+
- **Language**: TypeScript
- **State Management**: RxJS
- **UI Library**: Angular Material / Bootstrap 5
- **Build Tool**: Angular CLI

## 📋 Prerequisites

Sebelum memulai, pastikan Anda memiliki:
- **Node.js**: Versi LTS (misalnya, 20.x atau lebih baru).
- **npm**: Versi 10+ (biasanya terinstal bersama Node.js).
- **Angular CLI**: `npm install -g @angular/cli`

## ⚙️ Installation

1.  **Navigasi ke direktori frontend:**
    ```bash
    cd Frontend
    ```

2.  **Instal dependensi:**
    ```bash
    npm install
    ```

## 🚀 Development Server

Untuk menjalankan server pengembangan dengan *live-reload*:

```bash
ng serve -o
```

Buka browser Anda dan navigasikan ke `http://localhost:4200/`. Aplikasi akan secara otomatis me-reload jika ada perubahan pada file sumber.

## 📦 Build untuk Production

Untuk membuat build aplikasi yang siap untuk production:

```bash
ng build --configuration production
```

Hasil build akan disimpan di direktori `dist/university-website/`. File-file ini sudah ter-minify dan teroptimasi untuk production.

## ✅ Running Tests

-   **Unit Tests:** Jalankan tes unit dengan Karma & Jasmine.
    ```bash
    ng test
    ```

-   **End-to-End (E2E) Tests:** Jalankan tes E2E (jika sudah dikonfigurasi).
    ```bash
    ng e2e
    ```

## 🏗️ Project Structure

Struktur direktori utama aplikasi ini adalah sebagai berikut:

```
src/
├── app/
│   ├── components/     # Komponen UI (Header, Footer, Home, etc.)
│   ├── pages/          # Komponen "pintar" per halaman (Student, Courses, etc.)
│   ├── models/         # Model data (interface/class TypeScript)
│   ├── services/       # Servis untuk logika bisnis dan call API
│   ├── guards/         # Route guards untuk otentikasi & otorisasi
│   ├── app.config.ts   # Konfigurasi level aplikasi
│   ├── app.component.ts  # Komponen root
│   └── app.routes.ts   # Definisi routing utama
├── assets/             # File statis (gambar, ikon, dll.)
├── environments/       # Konfigurasi environment (dev & prod)
│   ├── environment.ts
│   └── environment.prod.ts
├── main.ts             # Entry point utama aplikasi
└── styles.css          # Global styles
```

## 🔧 Environment Configuration

Konfigurasi spesifik untuk environment (seperti URL API) disimpan di `src/environments/`.

-   `src/environments/environment.ts` (untuk development)
-   `src/environments/environment.prod.ts` (untuk production)

**Contoh (`environment.ts`):**
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};
```

## 🔗 API Integration Notes

Semua interaksi dengan API backend dilakukan melalui *services* yang ada di `src/app/services/`. Service ini menggunakan `HttpClient` dari Angular dan mengambil `apiUrl` dari file environment yang sesuai untuk melakukan request HTTP ke backend.
