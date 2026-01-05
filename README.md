# Proyek Website Universitas

Proyek ini adalah sistem informasi berbasis web untuk sebuah universitas, yang mencakup antarmuka untuk mahasiswa dan calon mahasiswa, serta panel admin untuk manajemen konten.

## Deskripsi Singkat

Website Universitas ini dirancang untuk menjadi platform pusat informasi dan interaksi bagi seluruh civitas akademika. Proyek ini menyediakan fitur-fitur seperti informasi program studi, berita dan acara, galeri, serta portal khusus untuk mahasiswa dan admin. Tujuannya adalah untuk menciptakan sistem yang informatif, mudah diakses, dan efisien.

## Struktur Folder

Proyek ini dibagi menjadi tiga direktori utama:

- **`/Frontend`**: Berisi seluruh kode sumber untuk antarmuka pengguna (UI) yang dibangun menggunakan framework Angular. Di dalamnya terdapat komponen, service, dan aset-aset statis seperti gambar dan stylesheet.
- **`/Backend`**: Berisi kode sumber untuk sisi server yang menangani logika bisnis, otentikasi, dan menyediakan API untuk aplikasi frontend. Dibangun menggunakan Java dengan framework Spring Boot.
- **`/Database`**: Berisi skrip SQL untuk mendefinisikan skema database, termasuk tabel, relasi, dan data awal jika diperlukan.

## Persyaratan Sistem

Pastikan sistem Anda memenuhi persyaratan berikut sebelum memulai:

- **Node.js**: Versi `18.x` atau yang lebih baru.
- **NPM**: Versi `9.x` atau yang lebih baru (biasanya terinstal bersama Node.js).
- **Java Development Kit (JDK)**: Versi `17` atau yang lebih baru.
- **Maven**: Versi `3.8.x` atau yang lebih baru untuk manajemen dependensi backend.
- **Database**: Sistem manajemen database relasional seperti **MySQL**, **PostgreSQL**, atau yang sejenis.

## Cara Menjalankan Proyek

Untuk menjalankan proyek ini secara lokal, Anda perlu menjalankan ketiga komponen (Database, Backend, Frontend) secara terpisah.

1.  **Setup Database**: Impor file `schema.sql` ke dalam sistem manajemen database Anda.
2.  **Jalankan Backend**: Navigasikan ke folder `Backend` dan jalankan aplikasi Spring Boot menggunakan Maven.
3.  **Jalankan Frontend**: Buka terminal baru, navigasikan ke folder `Frontend`, instal dependensi, dan jalankan server pengembangan Angular.

Setelah semua komponen berjalan, buka browser dan akses `http://localhost:4200`.

## Instalasi dan Setup

Berikut adalah langkah-langkah detail untuk instalasi setiap bagian:

### 1. Database

1.  Pastikan Anda sudah menginstal sistem manajemen database (misalnya, MySQL).
2.  Buat database baru dengan nama `university_db`.
3.  Impor skema database menggunakan file `schema.sql` yang ada di folder `/Database`.
    ```sql
    mysql -u [username] -p university_db < schema.sql
    ```

### 2. Backend

1.  Buka terminal dan navigasikan ke direktori `Backend`.
    ```bash
    cd Backend
    ```
2.  Pastikan file `application.properties` di `src/main/resources` telah dikonfigurasi dengan benar untuk terhubung ke database Anda (URL, username, dan password).
3.  Gunakan Maven untuk menjalankan aplikasi Spring Boot.
    ```bash
    mvn spring-boot:run
    ```
4.  Server backend akan berjalan di `http://localhost:8080`.

### 3. Frontend

1.  Buka terminal baru dan navigasikan ke direktori `Frontend`.
    ```bash
    cd Frontend
    ```
2.  Instal semua dependensi yang diperlukan menggunakan NPM.
    ```bash
    npm install
    ```
3.  Jalankan server pengembangan Angular.
    ```bash
    ng serve
    ```
4.  Aplikasi frontend akan dapat diakses melalui `http://localhost:4200`.

## Kontribusi

Kami sangat terbuka untuk kontribusi dari siapa pun. Jika Anda ingin berkontribusi, silakan ikuti panduan berikut:

1.  **Fork** repositori ini.
2.  Buat **branch** baru untuk fitur atau perbaikan Anda (`git checkout -b fitur/nama-fitur`).
3.  Lakukan perubahan dan **commit** (`git commit -m 'Menambahkan fitur X'`).
4.  **Push** ke branch Anda (`git push origin fitur/nama-fitur`).
5.  Buat **Pull Request** baru.

## Lisensi

Proyek ini dilisensikan di bawah **Lisensi MIT**. Lihat file `LICENSE` untuk detail lebih lanjut.

## Link

- [Dokumentasi Angular](https://angular.io/docs)
- [Dokumentasi Spring Boot](https://spring.io/projects/spring-boot)
- [Dokumentasi Maven](https://maven.apache.org/guides/)
