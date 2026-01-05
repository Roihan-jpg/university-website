-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Jan 05, 2026 at 12:10 PM
-- Server version: 8.0.44
-- PHP Version: 8.3.25

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `university_programs_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `activities`
--

CREATE TABLE `activities` (
  `id` bigint NOT NULL,
  `description` text,
  `image` varchar(500) DEFAULT NULL,
  `title` varchar(200) NOT NULL,
  `program_id` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `activities`
--

INSERT INTO `activities` (`id`, `description`, `image`, `title`, `program_id`) VALUES
(1, 'Seminar teknologi terkini dengan pembicara dari industri', 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=400&fit=crop', 'SEMINAR', 1),
(2, 'Praktikum hands-on di laboratorium modern', 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=400&fit=crop', 'PRAKTIKUM', 1),
(3, 'Pameran project dan karya mahasiswa', 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&h=400&fit=crop', 'EXPO', 1),
(7, 'Praktik pemeriksaan sistem kendaraan dan troubleshooting kasus umum.', 'https://picsum.photos/seed/act-oto-1/800/500', 'Praktik Tune-Up & Diagnosis', 4),
(8, 'Proyek peningkatan efisiensi/performa sederhana dan dokumentasi teknis.', 'https://picsum.photos/seed/act-oto-2/800/500', 'Mini Project Rekayasa', 4);

-- --------------------------------------------------------

--
-- Table structure for table `career_prospects`
--

CREATE TABLE `career_prospects` (
  `id` bigint NOT NULL,
  `description` text NOT NULL,
  `image` varchar(500) DEFAULT NULL,
  `title` varchar(200) NOT NULL,
  `program_id` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `career_prospects`
--

INSERT INTO `career_prospects` (`id`, `description`, `image`, `title`, `program_id`) VALUES
(1, 'Mengembangkan website dan aplikasi web modern dengan teknologi terkini', 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=400&fit=crop', 'WEB DEVELOPER', 1),
(2, 'Melindungi sistem dan data dari ancaman keamanan siber', 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=400&fit=crop', 'CYBER SECURITY', 1),
(3, 'Merancang antarmuka yang user-friendly dan estetik', 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=400&h=400&fit=crop', 'UI/UX DESIGNER', 1),
(7, 'Peluang kerja di dealer, bengkel, manufaktur, dan inspeksi kualitas.', 'https://picsum.photos/seed/cp-oto-1/800/500', 'Industri Otomotif & Bengkel', 4),
(8, 'Peluang baru di perawatan dan layanan kendaraan listrik.', 'https://picsum.photos/seed/cp-oto-2/800/500', 'Teknologi EV', 4);

-- --------------------------------------------------------

--
-- Table structure for table `contacts`
--

CREATE TABLE `contacts` (
  `id` bigint NOT NULL,
  `email` varchar(200) NOT NULL,
  `lokasi` varchar(500) NOT NULL,
  `telepon` varchar(50) NOT NULL,
  `website` varchar(200) DEFAULT NULL,
  `program_id` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `contacts`
--

INSERT INTO `contacts` (`id`, `email`, `lokasi`, `telepon`, `website`, `program_id`) VALUES
(1, 'ti@politeknik.ac.id', 'Gedung A, Lantai 2, Kampus Politeknik', '(021) 1234-5678', 'ti.politeknik.ac.id', 1),
(3, 'otomotif@kampus.ac.id', 'Gedung F Lt.1 - PSDKU', '(0334) 778899', 'https://kampus.ac.id/otomotif', 4);

-- --------------------------------------------------------

--
-- Table structure for table `curriculum`
--

CREATE TABLE `curriculum` (
  `id` bigint NOT NULL,
  `semester` int NOT NULL,
  `sks` int NOT NULL,
  `program_id` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `curriculum_mata_kuliah`
--

CREATE TABLE `curriculum_mata_kuliah` (
  `curriculum_id` bigint NOT NULL,
  `mata_kuliah` varchar(200) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `facilities`
--

CREATE TABLE `facilities` (
  `id` bigint NOT NULL,
  `deskripsi` text NOT NULL,
  `image` varchar(500) DEFAULT NULL,
  `jenis` varchar(100) NOT NULL,
  `nama` varchar(200) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `lecturers`
--

CREATE TABLE `lecturers` (
  `id` bigint NOT NULL,
  `jabatan` varchar(100) NOT NULL,
  `nama` varchar(200) NOT NULL,
  `photo` varchar(500) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `lecturer_bidang_keahlian`
--

CREATE TABLE `lecturer_bidang_keahlian` (
  `lecturer_id` bigint NOT NULL,
  `bidang_keahlian` varchar(200) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `lecturer_gelar`
--

CREATE TABLE `lecturer_gelar` (
  `lecturer_id` bigint NOT NULL,
  `gelar` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `news_events`
--

CREATE TABLE `news_events` (
  `id` bigint NOT NULL,
  `date` varchar(100) NOT NULL,
  `description` text NOT NULL,
  `image` varchar(500) DEFAULT NULL,
  `title` varchar(200) NOT NULL,
  `program_id` bigint NOT NULL,
  `author` varchar(100) DEFAULT NULL,
  `category` varchar(20) NOT NULL,
  `content` text,
  `is_published` bit(1) NOT NULL,
  `short_description` text,
  `views` int DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `news_events`
--

INSERT INTO `news_events` (`id`, `date`, `description`, `image`, `title`, `program_id`, `author`, `category`, `content`, `is_published`, `short_description`, `views`) VALUES
(1, '15 November 2024', 'Mahasiswa mengikuti pelatihan digital skills bersama Telkom', 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=400&h=400&fit=crop', 'Pelatihan Telkom Digital', 1, NULL, '', NULL, b'0', 'Mahasiswa mengikuti pelatihan digital skills bersama Telkom', NULL),
(2, '10 November 2024', 'Workshop pemrograman Python untuk data science', 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=400&fit=crop', 'Workshop Python', 1, NULL, '', NULL, b'0', NULL, NULL),
(3, '5 November 2024', 'Tim mahasiswa juara hackathon tingkat nasional', 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=400&fit=crop', 'Kompetisi Hackathon', 1, NULL, '', NULL, b'0', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `partners`
--

CREATE TABLE `partners` (
  `id` bigint NOT NULL,
  `description` text NOT NULL,
  `industry` varchar(200) NOT NULL,
  `job_types` text NOT NULL,
  `name` varchar(200) NOT NULL,
  `program_id` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `partners`
--

INSERT INTO `partners` (`id`, `description`, `industry`, `job_types`, `name`, `program_id`) VALUES
(1, 'Kerjasama dalam program magang dan rekrutmen', 'Telekomunikasi', 'IT Support, Network Engineer', 'PT Telkom Indonesia', 1),
(2, 'Program sertifikasi dan pelatihan industri', 'Perbankan', 'Software Developer, Data Analyst', 'PT Bank Mandiri', 1),
(3, 'Bootcamp dan hiring partnership', 'E-Commerce', 'Backend Developer, QA Engineer', 'Tokopedia', 1),
(5, 'Mitra magang servis berkala dan diagnosis kendaraan.', 'Dealer & Service', 'Internship', 'Dealer Auto Prima', 4),
(6, 'Kolaborasi pengantar sistem EV dan pemeliharaan dasar.', 'Kendaraan Listrik', 'Internship, Project', 'PT EV Nusantara', 4);

-- --------------------------------------------------------

--
-- Table structure for table `programs`
--

CREATE TABLE `programs` (
  `id` bigint NOT NULL,
  `akreditasi` varchar(10) DEFAULT NULL,
  `credits` int NOT NULL,
  `degree` varchar(100) NOT NULL,
  `description` text NOT NULL,
  `duration` varchar(50) NOT NULL,
  `employment_rate` int NOT NULL,
  `field` varchar(100) NOT NULL,
  `full_description` text,
  `image` varchar(500) DEFAULT NULL,
  `jenjang` enum('D3','D4') DEFAULT NULL,
  `jurusan` varchar(200) DEFAULT NULL,
  `kode_prodi` varchar(50) DEFAULT NULL,
  `name` varchar(200) NOT NULL,
  `profil_lulusan` text,
  `rating` double NOT NULL,
  `students` int NOT NULL,
  `tuition` varchar(100) NOT NULL,
  `visi` text
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `programs`
--

INSERT INTO `programs` (`id`, `akreditasi`, `credits`, `degree`, `description`, `duration`, `employment_rate`, `field`, `full_description`, `image`, `jenjang`, `jurusan`, `kode_prodi`, `name`, `profil_lulusan`, `rating`, `students`, `tuition`, `visi`) VALUES
(1, 'A', 144, 'Diploma 3 (D3)', 'Program studi yang mempelajari pengembangan perangkat lunak, kecerdasan buatan, jaringan komputer, dan basis data.', '3 Tahun', 96, 'Teknologi Informasi', 'Prodi D3 Teknologi Informasi adalah program yang menyiapkan tenaga ahli madya yang kompeten dalam bidang teknologi informasi...', 'https://plus.unsplash.com/premium_photo-1683121710572-7723bd2e235d?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'D3', 'Jurusan Teknologi Informasi', 'TI-D3', 'Teknologi Informasi', 'Lulusan yang kompeten dan profesional di bidang IT', 4.8, 312, 'Rp 3.500.000/semester', 'Menjadi program studi unggulan dalam bidang Teknologi Informasi yang berdaya saing global...'),
(2, 'A', 114, 'Diploma III (D3)', 'Program studi yang berfokus pada penguasaan kompetensi akuntansi keuangan, perpajakan, audit, dan sistem informasi akuntansi.', '3 Tahun', 92, 'Akuntansi & Keuangan', 'Prodi D3 Akuntansi adalah program yang menyiapkan tenaga ahli madya yang kompeten dalam bidang akuntansi...', 'https://plus.unsplash.com/premium_photo-1679784204551-013181bb687f?q=80&w=1920', 'D3', 'Jurusan Akuntansi', 'AK-D3', 'Akuntansi', NULL, 4.6, 480, 'Rp 5.500.000/semester', 'Menjadi program studi akuntansi yang unggul dalam menghasilkan tenaga ahli madya...'),
(3, 'B', 123, 'Diploma 3 (D3)', 'bergerak di bidang Teknik Sipil, sebuah disiplin yang berfokus pada merancang, membangun, dan mengelola berbagai infrastruktur penting yang menunjang aktivitas masyarakat. Mulai dari jalan, jembatan, gedung, drainase, hingga sistem air dan lingkungan—semua dirancang agar kuat, aman, dan berkelanjutan.\n\nMelalui pendekatan perhitungan yang presisi dan pemahaman terhadap kondisi lapangan, Teknik Sipil hadir untuk menciptakan solusi rekayasa yang berdampak langsung pada kemajuan dan kenyamanan hidup banyak orang.', '3 Tahun', 80, 'Teknik & Rekayasa', NULL, 'https://images.unsplash.com/photo-1691314895024-1ed819e55e37?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'D3', 'Jurusan Teknik Sipil', 'TS-D3', 'Teknik Sipil', NULL, 3, 212, '', NULL),
(4, 'B', 144, 'Sarjana Terapan (D4)', 'Program sarjana terapan yang fokus pada teknologi otomotif: sistem kendaraan, perawatan, diagnosis, dan inovasi rekayasa.', '8 Semester', 90, 'Otomotif', 'Mempelajari engine & powertrain, sistem kelistrikan kendaraan, chassis, diagnosis menggunakan tools, manajemen bengkel, serta pengantar kendaraan listrik (EV). Fokus praktik, troubleshooting, dan proyek rekayasa.', 'https://picsum.photos/seed/d4-otomotif/1400/800', 'D4', 'Teknologi Rekayasa Otomotif', 'D4TRO001', 'Teknologi Rekayasa Otomotif', 'Service Engineer, Automotive Technician Lead, Quality Inspector, EV Technician, Workshop Manager.', 4.7, 170, 'Rp 4.900.000/semester', 'Menjadi program D4 otomotif terapan unggul yang menghasilkan lulusan kompeten dan adaptif pada perkembangan teknologi kendaraan.'),
(5, 'A', 1165, 'Diploma 3 (D3)', 'qwertyuiopagghsdghgghs', '3 Tahun', 98, 'Teknologi Informasi', 'gahgstthghgahhbgsss', 'https://plus.unsplash.com/premium_photo-1683121710572-7723bd2e235d?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'D3', 'Jurusan Teknologi Informasi', 'TI-D3', 'Teknologi Informasi v2', '', 4.5, 67, 'Rp 5.500.000/semester', '');

-- --------------------------------------------------------

--
-- Table structure for table `program_careers`
--

CREATE TABLE `program_careers` (
  `program_id` bigint NOT NULL,
  `career` varchar(200) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `program_careers`
--

INSERT INTO `program_careers` (`program_id`, `career`) VALUES
(2, 'Staf Akuntansi'),
(2, 'Staf Pajak'),
(2, 'Auditor Junior'),
(2, 'Administrasi Keuangan'),
(1, 'Software Engineer'),
(1, 'Data Scientist'),
(1, 'AI Specialist'),
(1, 'Systems Architect'),
(1, 'Fullstack Developer'),
(4, 'Service Engineer'),
(4, 'Quality Inspector'),
(4, 'EV Technician'),
(4, 'Workshop Manager');

-- --------------------------------------------------------

--
-- Table structure for table `program_facility`
--

CREATE TABLE `program_facility` (
  `program_id` bigint NOT NULL,
  `facility_id` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `program_highlights`
--

CREATE TABLE `program_highlights` (
  `program_id` bigint NOT NULL,
  `highlight` varchar(200) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `program_highlights`
--

INSERT INTO `program_highlights` (`program_id`, `highlight`) VALUES
(2, 'Akuntansi Keuangan'),
(2, 'Perpajakan'),
(2, 'Audit Dasar'),
(2, 'Sistem Informasi Akuntansi'),
(1, 'AI & Machine Learning'),
(1, 'Software Development'),
(1, 'Websites & Mobile Apps'),
(1, 'Data Science'),
(4, 'Praktik diagnosis kendaraan dengan alat uji'),
(4, 'Pembelajaran sistem kelistrikan & ECU dasar'),
(4, 'Pengantar kendaraan listrik (EV) dan perawatannya');

-- --------------------------------------------------------

--
-- Table structure for table `program_lecturer`
--

CREATE TABLE `program_lecturer` (
  `program_id` bigint NOT NULL,
  `lecturer_id` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `program_misi`
--

CREATE TABLE `program_misi` (
  `program_id` bigint NOT NULL,
  `misi` text
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `program_misi`
--

INSERT INTO `program_misi` (`program_id`, `misi`) VALUES
(1, 'Menyelenggarakan pendidikan berkualitas dalam bidang Teknologi Informasi'),
(1, 'Melakukan penelitian inovatif yang bermanfaat bagi masyarakat'),
(1, 'Melaksanakan pengabdian kepada masyarakat berbasis teknologi informasi'),
(1, 'Membangun kerjasama dengan industri dan institusi pendidikan'),
(4, 'Menyelenggarakan pendidikan rekayasa otomotif berbasis praktik'),
(4, 'Mendorong inovasi dan pemecahan masalah teknis'),
(4, 'Menguatkan kerja sama dengan industri otomotif');

-- --------------------------------------------------------

--
-- Table structure for table `program_tujuan`
--

CREATE TABLE `program_tujuan` (
  `program_id` bigint NOT NULL,
  `tujuan` text
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `program_tujuan`
--

INSERT INTO `program_tujuan` (`program_id`, `tujuan`) VALUES
(4, 'Lulusan mampu mendiagnosis dan memperbaiki sistem kendaraan'),
(4, 'Lulusan memahami kelistrikan kendaraan dan kontrol dasar'),
(4, 'Lulusan mampu mengelola pekerjaan bengkel secara profesional');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `activities`
--
ALTER TABLE `activities`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FK43la1peu04x1bsb98fpco4w52` (`program_id`);

--
-- Indexes for table `career_prospects`
--
ALTER TABLE `career_prospects`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FKecr39ju75legi2vh3mh6gynvp` (`program_id`);

--
-- Indexes for table `contacts`
--
ALTER TABLE `contacts`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UK_9stlkyv17bkvb5d7qwi2m3p02` (`program_id`);

--
-- Indexes for table `curriculum`
--
ALTER TABLE `curriculum`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FKr92n9i8wxs9iqsq9ubjribnqf` (`program_id`);

--
-- Indexes for table `curriculum_mata_kuliah`
--
ALTER TABLE `curriculum_mata_kuliah`
  ADD KEY `FKngcpm2buvbms9w9gq3rl9931p` (`curriculum_id`);

--
-- Indexes for table `facilities`
--
ALTER TABLE `facilities`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `lecturers`
--
ALTER TABLE `lecturers`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `lecturer_bidang_keahlian`
--
ALTER TABLE `lecturer_bidang_keahlian`
  ADD KEY `FKbdyfe6awtudwe2w8kjweoeit6` (`lecturer_id`);

--
-- Indexes for table `lecturer_gelar`
--
ALTER TABLE `lecturer_gelar`
  ADD KEY `FKog3qp0s592wrugn6lt3lr0vyh` (`lecturer_id`);

--
-- Indexes for table `news_events`
--
ALTER TABLE `news_events`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FK5j4iaw5st661ug64m1tbmmeht` (`program_id`);

--
-- Indexes for table `partners`
--
ALTER TABLE `partners`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FK64myim8xsa9on3q89d9uequvo` (`program_id`);

--
-- Indexes for table `programs`
--
ALTER TABLE `programs`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `program_careers`
--
ALTER TABLE `program_careers`
  ADD KEY `FKhq75rhy8o1q9s5277bwymkosw` (`program_id`);

--
-- Indexes for table `program_facility`
--
ALTER TABLE `program_facility`
  ADD KEY `FK8qo5qrt6ck9rkr9222xpr43nm` (`facility_id`),
  ADD KEY `FKj8oqao93dtpn1tivto3224e6r` (`program_id`);

--
-- Indexes for table `program_highlights`
--
ALTER TABLE `program_highlights`
  ADD KEY `FKjrh6h7x00y96aedp8cg2npfr1` (`program_id`);

--
-- Indexes for table `program_lecturer`
--
ALTER TABLE `program_lecturer`
  ADD KEY `FK4fmxxhrjl4qqko7axbsxs3mmb` (`lecturer_id`),
  ADD KEY `FK5l3jekj9j6t3n67h6gjigwgrl` (`program_id`);

--
-- Indexes for table `program_misi`
--
ALTER TABLE `program_misi`
  ADD KEY `FKmuudvqm1hixjm9621vtde1yjt` (`program_id`);

--
-- Indexes for table `program_tujuan`
--
ALTER TABLE `program_tujuan`
  ADD KEY `FKt6478nv54rn6oh0tjnx63q02t` (`program_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `activities`
--
ALTER TABLE `activities`
  MODIFY `id` bigint NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `career_prospects`
--
ALTER TABLE `career_prospects`
  MODIFY `id` bigint NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `contacts`
--
ALTER TABLE `contacts`
  MODIFY `id` bigint NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `curriculum`
--
ALTER TABLE `curriculum`
  MODIFY `id` bigint NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `facilities`
--
ALTER TABLE `facilities`
  MODIFY `id` bigint NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `lecturers`
--
ALTER TABLE `lecturers`
  MODIFY `id` bigint NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `news_events`
--
ALTER TABLE `news_events`
  MODIFY `id` bigint NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `partners`
--
ALTER TABLE `partners`
  MODIFY `id` bigint NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `programs`
--
ALTER TABLE `programs`
  MODIFY `id` bigint NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `activities`
--
ALTER TABLE `activities`
  ADD CONSTRAINT `FK43la1peu04x1bsb98fpco4w52` FOREIGN KEY (`program_id`) REFERENCES `programs` (`id`);

--
-- Constraints for table `career_prospects`
--
ALTER TABLE `career_prospects`
  ADD CONSTRAINT `FKecr39ju75legi2vh3mh6gynvp` FOREIGN KEY (`program_id`) REFERENCES `programs` (`id`);

--
-- Constraints for table `contacts`
--
ALTER TABLE `contacts`
  ADD CONSTRAINT `FKqoqqdtnm5x97sfk1qhgkdc7bq` FOREIGN KEY (`program_id`) REFERENCES `programs` (`id`);

--
-- Constraints for table `curriculum`
--
ALTER TABLE `curriculum`
  ADD CONSTRAINT `FKr92n9i8wxs9iqsq9ubjribnqf` FOREIGN KEY (`program_id`) REFERENCES `programs` (`id`);

--
-- Constraints for table `curriculum_mata_kuliah`
--
ALTER TABLE `curriculum_mata_kuliah`
  ADD CONSTRAINT `FKngcpm2buvbms9w9gq3rl9931p` FOREIGN KEY (`curriculum_id`) REFERENCES `curriculum` (`id`);

--
-- Constraints for table `lecturer_bidang_keahlian`
--
ALTER TABLE `lecturer_bidang_keahlian`
  ADD CONSTRAINT `FKbdyfe6awtudwe2w8kjweoeit6` FOREIGN KEY (`lecturer_id`) REFERENCES `lecturers` (`id`);

--
-- Constraints for table `lecturer_gelar`
--
ALTER TABLE `lecturer_gelar`
  ADD CONSTRAINT `FKog3qp0s592wrugn6lt3lr0vyh` FOREIGN KEY (`lecturer_id`) REFERENCES `lecturers` (`id`);

--
-- Constraints for table `news_events`
--
ALTER TABLE `news_events`
  ADD CONSTRAINT `FK5j4iaw5st661ug64m1tbmmeht` FOREIGN KEY (`program_id`) REFERENCES `programs` (`id`);

--
-- Constraints for table `partners`
--
ALTER TABLE `partners`
  ADD CONSTRAINT `FK64myim8xsa9on3q89d9uequvo` FOREIGN KEY (`program_id`) REFERENCES `programs` (`id`);

--
-- Constraints for table `program_careers`
--
ALTER TABLE `program_careers`
  ADD CONSTRAINT `FKhq75rhy8o1q9s5277bwymkosw` FOREIGN KEY (`program_id`) REFERENCES `programs` (`id`);

--
-- Constraints for table `program_facility`
--
ALTER TABLE `program_facility`
  ADD CONSTRAINT `FK8qo5qrt6ck9rkr9222xpr43nm` FOREIGN KEY (`facility_id`) REFERENCES `facilities` (`id`),
  ADD CONSTRAINT `FKj8oqao93dtpn1tivto3224e6r` FOREIGN KEY (`program_id`) REFERENCES `programs` (`id`);

--
-- Constraints for table `program_highlights`
--
ALTER TABLE `program_highlights`
  ADD CONSTRAINT `FKjrh6h7x00y96aedp8cg2npfr1` FOREIGN KEY (`program_id`) REFERENCES `programs` (`id`);

--
-- Constraints for table `program_lecturer`
--
ALTER TABLE `program_lecturer`
  ADD CONSTRAINT `FK4fmxxhrjl4qqko7axbsxs3mmb` FOREIGN KEY (`lecturer_id`) REFERENCES `lecturers` (`id`),
  ADD CONSTRAINT `FK5l3jekj9j6t3n67h6gjigwgrl` FOREIGN KEY (`program_id`) REFERENCES `programs` (`id`);

--
-- Constraints for table `program_misi`
--
ALTER TABLE `program_misi`
  ADD CONSTRAINT `FKmuudvqm1hixjm9621vtde1yjt` FOREIGN KEY (`program_id`) REFERENCES `programs` (`id`);

--
-- Constraints for table `program_tujuan`
--
ALTER TABLE `program_tujuan`
  ADD CONSTRAINT `FKt6478nv54rn6oh0tjnx63q02t` FOREIGN KEY (`program_id`) REFERENCES `programs` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
