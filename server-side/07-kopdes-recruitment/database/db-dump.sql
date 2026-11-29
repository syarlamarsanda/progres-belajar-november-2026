-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Waktu pembuatan: 26 Nov 2026 pada 04.36
-- Versi server: 10.4.28-MariaDB
-- Versi PHP: 8.2.4

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `kopdes_recruitment`
--

-- --------------------------------------------------------

--
-- Struktur dari tabel `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` bigint(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Struktur dari tabel `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` bigint(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Struktur dari tabel `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` varchar(255) NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Struktur dari tabel `integrity_reports`
--

CREATE TABLE `integrity_reports` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `vacancy_id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `report_reference` varchar(32) NOT NULL,
  `issue_type` enum('FICTIVE_COOPERATIVE','SUBSIDY_MISUSE','NEPOTISM_RECRUITMENT','FUND_TRANSPARENCY') NOT NULL,
  `chronology` text NOT NULL,
  `status` enum('UNDER_INVESTIGATION','RESOLVED','DISMISSED') NOT NULL DEFAULT 'UNDER_INVESTIGATION',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `integrity_reports`
--

INSERT INTO `integrity_reports` (`id`, `vacancy_id`, `user_id`, `report_reference`, `issue_type`, `chronology`, `status`, `created_at`, `updated_at`) VALUES
(5, 3, 4, 'RPT-260721-0005', 'NEPOTISM_RECRUITMENT', 'Mohon audit keterbukaan seleksi pegawai gerai agar memprioritaskan pendaftar terverifikasi sistem.', 'UNDER_INVESTIGATION', '2026-07-21 04:30:00', '2026-07-21 04:30:00'),
(6, 1, 3, 'RPT-261126-0006', 'FICTIVE_COOPERATIVE', 'Laporan pemeriksaan operasional kantor unit koperasi dan jadwal layanan anggota.', 'UNDER_INVESTIGATION', '2026-11-25 19:54:26', '2026-11-25 19:54:26');

-- --------------------------------------------------------

--
-- Struktur dari tabel `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` smallint(5) UNSIGNED NOT NULL,
  `reserved_at` int(10) UNSIGNED DEFAULT NULL,
  `available_at` int(10) UNSIGNED NOT NULL,
  `created_at` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Struktur dari tabel `job_applications`
--

CREATE TABLE `job_applications` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `vacancy_id` bigint(20) UNSIGNED NOT NULL,
  `application_reference` varchar(32) NOT NULL,
  `notes` text DEFAULT NULL,
  `application_status` enum('PENDING','ACCEPTED','REJECTED') NOT NULL DEFAULT 'PENDING',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `job_applications`
--

INSERT INTO `job_applications` (`id`, `user_id`, `vacancy_id`, `application_reference`, `notes`, `application_status`, `created_at`, `updated_at`) VALUES
(14, 2, 1, 'APP-260721-0014', 'Siap ditempatkan penuh waktu di unit Kopdes Singosari', 'PENDING', '2026-07-21 03:59:10', '2026-07-21 03:59:10'),
(15, 3, 2, 'APP-261126-0015', 'Siap ditempatkan penuh waktu di unit Kopdes Tani Makmur Lawang', 'PENDING', '2026-11-25 20:00:17', '2026-11-25 20:00:17');

-- --------------------------------------------------------

--
-- Struktur dari tabel `job_application_positions`
--

CREATE TABLE `job_application_positions` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `application_id` bigint(20) UNSIGNED NOT NULL,
  `position_id` bigint(20) UNSIGNED NOT NULL,
  `status` enum('PENDING','ACCEPTED','REJECTED') NOT NULL DEFAULT 'PENDING',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `job_application_positions`
--

INSERT INTO `job_application_positions` (`id`, `application_id`, `position_id`, `status`, `created_at`, `updated_at`) VALUES
(1, 14, 1, 'PENDING', '2026-07-21 03:59:10', '2026-07-21 03:59:10'),
(2, 15, 5, 'PENDING', '2026-11-25 20:00:17', '2026-11-25 20:00:17');

-- --------------------------------------------------------

--
-- Struktur dari tabel `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Struktur dari tabel `job_categories`
--

CREATE TABLE `job_categories` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `job_category` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `job_categories`
--

INSERT INTO `job_categories` (`id`, `job_category`, `created_at`, `updated_at`) VALUES
(1, 'Administrasi & Keuangan Kopdes', '2026-07-20 01:00:00', '2026-07-20 01:00:00'),
(2, 'Logistik Pangan & Gudang Pupuk', '2026-07-20 01:00:00', '2026-07-20 01:00:00'),
(3, 'Operasional Gerai Sembako & UMKM', '2026-07-20 01:00:00', '2026-07-20 01:00:00'),
(4, 'Mekanik & Alat Mesin Pertanian', '2026-07-20 01:00:00', '2026-07-20 01:00:00');

-- --------------------------------------------------------

--
-- Struktur dari tabel `job_vacancies`
--

CREATE TABLE `job_vacancies` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `job_category_id` bigint(20) UNSIGNED NOT NULL,
  `regional_id` bigint(20) UNSIGNED NOT NULL,
  `kopdes_name` varchar(255) NOT NULL,
  `address` text NOT NULL,
  `description` text NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `job_vacancies`
--

INSERT INTO `job_vacancies` (`id`, `job_category_id`, `regional_id`, `kopdes_name`, `address`, `description`, `created_at`, `updated_at`) VALUES
(1, 1, 1, 'Kopdes Merah Putih Singosari', 'Jl. Raya Koperasi No. 12, Singosari, Kab. Malang', 'Unit koperasi desa pengelola gerai sembako, simpan pinjam, dan sarana produksi pertanian', '2026-07-20 02:00:00', '2026-07-20 02:00:00'),
(2, 2, 2, 'Kopdes Tani Makmur Lawang', 'Jl. Thamrin No. 45, Lawang, Kab. Malang', 'Pusat distribusi pupuk bersubsidi, gabah kering, dan logistik pangan desa', '2026-07-20 02:15:00', '2026-07-20 02:15:00'),
(3, 3, 3, 'Kopdes Sejahtera Sokaraja', 'Jl. Suparjo Rustam No. 10, Sokaraja, Kab. Banyumas', 'Pengelolaan gerai sembako murah dan pemasaran produk olahan UMKM lokal', '2026-07-20 02:30:00', '2026-07-20 02:30:00'),
(4, 4, 4, 'Kopdes Karya Mandiri Soreang', 'Jl. Raya Soreang-Banjaran No. 88, Kab. Bandung', 'Unit bengkel alsintan, traktor desa, dan pengolahan pascapanen hortikultura', '2026-07-20 02:45:00', '2026-07-20 02:45:00');

-- --------------------------------------------------------

--
-- Struktur dari tabel `kopdes_audits`
--

CREATE TABLE `kopdes_audits` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `vacancy_id` bigint(20) UNSIGNED NOT NULL,
  `legality_status` enum('VERIFIED_ACTIVE','UNDER_INVESTIGATION','SUSPENDED_FICTIVE') NOT NULL DEFAULT 'VERIFIED_ACTIVE',
  `village_capital_realization` bigint(20) UNSIGNED NOT NULL DEFAULT 0,
  `real_employment_count` int(10) UNSIGNED NOT NULL DEFAULT 0,
  `auditor_notes` text DEFAULT NULL,
  `last_audited_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `kopdes_audits`
--

INSERT INTO `kopdes_audits` (`id`, `vacancy_id`, `legality_status`, `village_capital_realization`, `real_employment_count`, `auditor_notes`, `last_audited_at`, `created_at`, `updated_at`) VALUES
(1, 1, 'VERIFIED_ACTIVE', 500000000, 14, 'Unit operasional aktif, pembukuan modal penyertaan desa tervalidasi Inspektorat & Dinas Koperasi.', '2026-11-26 03:33:56', '2026-07-20 02:00:00', '2026-11-25 20:33:56'),
(2, 2, 'VERIFIED_ACTIVE', 450000000, 5, 'Gudang pupuk dan pangan beroperasi aktif sesuai laporan pertanggungjawaban.', '2026-07-20 02:30:00', '2026-07-20 02:30:00', '2026-07-20 02:30:00'),
(3, 3, 'UNDER_INVESTIGATION', 300000000, 4, 'Dalam verifikasi lapangan terkait laporan warga mengenai transparansi rekrutmen kasir.', '2026-07-21 01:00:00', '2026-07-20 03:00:00', '2026-07-21 01:00:00'),
(4, 4, 'VERIFIED_ACTIVE', 600000000, 3, 'Bengkel alsintan aktif melayani kelompok tani sekitar.', '2026-07-20 03:30:00', '2026-07-20 03:30:00', '2026-07-20 03:30:00');

-- --------------------------------------------------------

--
-- Struktur dari tabel `kopdes_feedbacks`
--

CREATE TABLE `kopdes_feedbacks` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `vacancy_id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `rating` tinyint(3) UNSIGNED NOT NULL,
  `comment` text NOT NULL,
  `is_anonymous` tinyint(1) NOT NULL DEFAULT 0,
  `admin_response` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `kopdes_feedbacks`
--

INSERT INTO `kopdes_feedbacks` (`id`, `vacancy_id`, `user_id`, `rating`, `comment`, `is_anonymous`, `admin_response`, `created_at`, `updated_at`) VALUES
(1, 1, 5, 5, 'Pelayanan koperasi transparan dan membuka lowongan kerja nyata bagi pemuda desa.', 0, 'Terima kasih atas dukungan warga Desa Singosari.', '2026-07-21 04:15:00', '2026-07-21 04:15:00'),
(2, 1, 2, 5, 'Proses seleksi terbuka tanpa pungutan biaya apapun.', 0, NULL, '2026-07-21 04:20:00', '2026-07-21 04:20:00'),
(3, 2, 3, 4, 'Distribusi pupuk berjalan lancar, perlu penambahan jam operasional gudang.', 0, NULL, '2026-07-21 04:25:00', '2026-07-21 04:25:00'),
(4, 1, 3, 5, 'Pelayanan koperasi transparan dan membuka lowongan kerja nyata bagi pemuda desa.', 0, NULL, '2026-11-25 19:51:52', '2026-11-25 19:51:52');

-- --------------------------------------------------------

--
-- Struktur dari tabel `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2026_11_24_163335_create_personal_access_tokens_table', 1);

-- --------------------------------------------------------

--
-- Struktur dari tabel `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Struktur dari tabel `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` bigint(20) UNSIGNED NOT NULL,
  `name` text NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `personal_access_tokens`
--

INSERT INTO `personal_access_tokens` (`id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES
(1, 'App\\Models\\User', 6, 'auth_token', '5e4f053558119ae35b07e600f060ea0d7140ee94258f09c238a5dfad7ab88e6a', '[\"*\"]', NULL, NULL, '2026-11-25 19:12:24', '2026-11-25 19:12:24'),
(2, 'App\\Models\\User', 3, 'auth_token', '0d1fb328427a780ae1cb5c3c5426cb966cd0155a09d8f035396ec2336cd2d132', '[\"*\"]', NULL, NULL, '2026-11-25 19:12:28', '2026-11-25 19:12:28'),
(4, 'App\\Models\\User', 3, 'auth_token', 'c15fc308c0581b0ccd9fa5feb770e3811dcf851fd16258beb669b016148c87fe', '[\"*\"]', '2026-11-25 19:46:04', NULL, '2026-11-25 19:33:13', '2026-11-25 19:46:04'),
(6, 'App\\Models\\User', 3, 'auth_token', '2a2e0a58a5fb579cb8c3cc775db8dd69b29526cdc0f53837d2438b9f17fd06e7', '[\"*\"]', '2026-11-25 20:17:11', NULL, '2026-11-25 19:46:29', '2026-11-25 20:17:11');

-- --------------------------------------------------------

--
-- Struktur dari tabel `regionals`
--

CREATE TABLE `regionals` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `province` varchar(255) NOT NULL,
  `district` varchar(255) NOT NULL,
  `village` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `regionals`
--

INSERT INTO `regionals` (`id`, `province`, `district`, `village`, `created_at`, `updated_at`) VALUES
(1, 'Jawa Timur', 'Kabupaten Malang', 'Desa Singosari', '2026-07-20 01:00:00', '2026-07-20 01:00:00'),
(2, 'Jawa Timur', 'Kabupaten Malang', 'Desa Lawang', '2026-07-20 01:00:00', '2026-07-20 01:00:00'),
(3, 'Jawa Tengah', 'Kabupaten Banyumas', 'Desa Sokaraja', '2026-07-20 01:00:00', '2026-07-20 01:00:00'),
(4, 'Jawa Barat', 'Kabupaten Bandung', 'Desa Soreang', '2026-07-20 01:00:00', '2026-07-20 01:00:00'),
(5, 'Sulawesi Selatan', 'Kabupaten Gowa', 'Desa Sungguminasa', '2026-07-20 01:00:00', '2026-07-20 01:00:00');

-- --------------------------------------------------------

--
-- Struktur dari tabel `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `sessions`
--

INSERT INTO `sessions` (`id`, `user_id`, `ip_address`, `user_agent`, `payload`, `last_activity`) VALUES
('3YqoU7UkvdMIhYRH7svG4XtZRLVyzUkZo3XFyTzV', 1, '127.0.0.1', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Code/1.147.0 Chrome/150.0.7871.250 Electron/43.8.9 Safari/537.36', 'YTo2OntzOjY6Il90b2tlbiI7czo0MDoiS2xvcnVSNmJ6endRdnV6U0dEM1pmOFZUTDBuOFRPbmRhcXR4Zmh4VSI7czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6Mjg6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMC9hdWRpdHMiO3M6NToicm91dGUiO047fXM6MzoidXJsIjthOjE6e3M6ODoiaW50ZW5kZWQiO3M6MzE6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMC92YWNhbmNpZXMiO31zOjUwOiJsb2dpbl93ZWJfNTliYTM2YWRkYzJiMmY5NDAxNTgwZjAxNGM3ZjU4ZWE0ZTMwOTg5ZCI7aToxO3M6MTc6InBhc3N3b3JkX2hhc2hfd2ViIjtzOjY0OiIxNTNmYmRlZmQ0MmQ2NDIzMWJkZmM1YmExNDI0NWNmNDc4ZjkwZWIwMWQyNTdiMmNiZWQ1NTY1MzBkZTYwZjdlIjt9', 1795664036);

-- --------------------------------------------------------

--
-- Struktur dari tabel `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `id_card_number` varchar(16) NOT NULL,
  `name` varchar(255) NOT NULL,
  `born_date` date NOT NULL,
  `gender` enum('male','female') NOT NULL,
  `address` text NOT NULL,
  `regional_id` bigint(20) UNSIGNED NOT NULL,
  `is_admin` tinyint(1) NOT NULL DEFAULT 0,
  `role` enum('citizen','validator','admin') NOT NULL DEFAULT 'citizen',
  `password` varchar(255) NOT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `users`
--

INSERT INTO `users` (`id`, `id_card_number`, `name`, `born_date`, `gender`, `address`, `regional_id`, `is_admin`, `role`, `password`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, '3507240101850001', 'Usman M.Ti (Verifikator Dinas Koperasi)', '1985-01-01', 'male', 'Kantor Dinas Koperasi Kab. Malang', 1, 1, 'validator', '$2y$12$dk/myutfEBkjexFCPG5r7ejchmAgk7XYmegojpvAUbflNz5bGIsyS', NULL, '2026-07-20 01:00:00', '2026-07-20 01:00:00'),
(2, '3507242210740002', 'Siti Aminah', '1995-10-22', 'female', 'Jl. Raya Koperasi No. 12, Singosari', 1, 0, 'citizen', '$2y$12$dk/myutfEBkjexFCPG5r7ejchmAgk7XYmegojpvAUbflNz5bGIsyS', NULL, '2026-07-21 03:53:09', '2026-07-21 03:53:09'),
(3, '3507241508960003', 'Budi Santoso', '1996-08-15', 'male', 'Jl. Stasiun Lawang No. 8, Kab. Malang', 2, 0, 'citizen', '$2y$12$dk/myutfEBkjexFCPG5r7ejchmAgk7XYmegojpvAUbflNz5bGIsyS', NULL, '2026-07-21 03:53:09', '2026-07-21 03:53:09'),
(4, '3302190403990004', 'Rina Kartika', '1999-03-04', 'female', 'Jl. Jenderal Sudirman No. 21, Sokaraja', 3, 0, 'citizen', '$2y$12$dk/myutfEBkjexFCPG5r7ejchmAgk7XYmegojpvAUbflNz5bGIsyS', NULL, '2026-07-21 03:53:09', '2026-07-21 03:53:09'),
(5, '3507241205980001', 'Doni Rianto', '1998-05-12', 'male', 'Jl. Raya Singosari No. 45, Malang', 1, 0, 'citizen', '$2y$12$dk/myutfEBkjexFCPG5r7ejchmAgk7XYmegojpvAUbflNz5bGIsyS', NULL, '2026-07-21 03:53:14', '2026-07-21 03:53:14'),
(6, '3507241205980099', 'Ahmad Fauzi', '1998-05-12', 'male', 'Jl. Raya Singosari No. 45, Malang', 1, 0, 'citizen', '$2y$12$sVSPvP2u/Mx1vHUWLplm7u2d3yy7fht.Ol6Hin3eE8M5sQAGDD/lq', NULL, '2026-11-25 19:12:24', '2026-11-25 19:12:24');

-- --------------------------------------------------------

--
-- Struktur dari tabel `vacancy_positions`
--

CREATE TABLE `vacancy_positions` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `vacancy_id` bigint(20) UNSIGNED NOT NULL,
  `position` varchar(255) NOT NULL,
  `capacity` int(11) NOT NULL,
  `remaining_quota` int(11) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `vacancy_positions`
--

INSERT INTO `vacancy_positions` (`id`, `vacancy_id`, `position`, `capacity`, `remaining_quota`, `created_at`, `updated_at`) VALUES
(1, 1, 'Bendahara & Admin Keuangan', 3, 2, '2026-07-20 02:00:00', '2026-07-21 03:59:10'),
(2, 1, 'Operator Gudang Pupuk & Pangan', 5, 3, '2026-07-20 02:00:00', '2026-07-20 02:00:00'),
(3, 1, 'Kasir Gerai Sembako & UMKM', 4, 4, '2026-07-20 02:00:00', '2026-07-20 02:00:00'),
(4, 1, 'Teknisi Alat Mesin Pertanian', 2, 2, '2026-07-20 02:00:00', '2026-07-20 02:00:00'),
(5, 2, 'Kepala Gudang Logistik Pangan', 2, 1, '2026-07-20 02:15:00', '2026-11-25 20:00:17'),
(6, 2, 'Admin Distribusi Pupuk Subsidi', 3, 3, '2026-07-20 02:15:00', '2026-07-20 02:15:00'),
(7, 3, 'Kasir & Pramuniaga Gerai Desa', 4, 4, '2026-07-20 02:30:00', '2026-07-20 02:30:00'),
(8, 4, 'Mekanik Traktor & Mesin Panen', 3, 3, '2026-07-20 02:45:00', '2026-07-20 02:45:00');

-- --------------------------------------------------------

--
-- Struktur dari tabel `validations`
--

CREATE TABLE `validations` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `job_category_id` bigint(20) UNSIGNED NOT NULL,
  `validator_id` bigint(20) UNSIGNED DEFAULT NULL,
  `work_experience` text DEFAULT NULL,
  `job_position` varchar(255) NOT NULL,
  `reason_accepted` text NOT NULL,
  `status` enum('PENDING','ACCEPTED','DECLINED') NOT NULL DEFAULT 'PENDING',
  `validator_notes` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `validations`
--

INSERT INTO `validations` (`id`, `user_id`, `job_category_id`, `validator_id`, `work_experience`, `job_position`, `reason_accepted`, `status`, `validator_notes`, `created_at`, `updated_at`) VALUES
(1, 2, 1, 1, '3 tahun mengelola pembukuan kelompok tani desa', 'Bendahara & Admin Keuangan', 'Memiliki sertifikat akuntansi dasar dan berdomisili di wilayah Kopdes', 'ACCEPTED', 'Dokumen pengalaman kerja dan domisili terverifikasi petugas Dinas Koperasi', '2026-07-21 03:55:00', '2026-07-21 03:56:00'),
(2, 3, 2, 1, '2 tahun operator distribusi pupuk bersubsidi', 'Operator Gudang Pupuk & Pangan', 'Memahami pencatatan stok keluar masuk gudang desa', 'ACCEPTED', 'Terverifikasi sesuai domisili Kecamatan Lawang', '2026-07-21 03:55:00', '2026-07-21 03:56:00'),
(3, 4, 3, 1, '1 tahun kasir toko kelontong desa', 'Kasir Gerai Sembako & UMKM', 'Terbiasa menggunakan aplikasi kasir digital', 'ACCEPTED', NULL, '2026-07-21 03:57:00', '2026-11-25 20:30:42');

--
-- Indexes for dumped tables
--

--
-- Indeks untuk tabel `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_expiration_index` (`expiration`);

--
-- Indeks untuk tabel `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_locks_expiration_index` (`expiration`);

--
-- Indeks untuk tabel `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`),
  ADD KEY `failed_jobs_connection_queue_failed_at_index` (`connection`,`queue`,`failed_at`);

--
-- Indeks untuk tabel `integrity_reports`
--
ALTER TABLE `integrity_reports`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `integrity_reports_reference_unique` (`report_reference`),
  ADD KEY `integrity_reports_vacancy_id_foreign` (`vacancy_id`),
  ADD KEY `integrity_reports_user_id_foreign` (`user_id`);

--
-- Indeks untuk tabel `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indeks untuk tabel `job_applications`
--
ALTER TABLE `job_applications`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `job_applications_user_id_unique` (`user_id`),
  ADD UNIQUE KEY `job_applications_reference_unique` (`application_reference`),
  ADD KEY `job_applications_vacancy_id_foreign` (`vacancy_id`);

--
-- Indeks untuk tabel `job_application_positions`
--
ALTER TABLE `job_application_positions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `job_application_positions_application_id_foreign` (`application_id`),
  ADD KEY `job_application_positions_position_id_foreign` (`position_id`);

--
-- Indeks untuk tabel `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indeks untuk tabel `job_categories`
--
ALTER TABLE `job_categories`
  ADD PRIMARY KEY (`id`);

--
-- Indeks untuk tabel `job_vacancies`
--
ALTER TABLE `job_vacancies`
  ADD PRIMARY KEY (`id`),
  ADD KEY `job_vacancies_job_category_id_foreign` (`job_category_id`),
  ADD KEY `job_vacancies_regional_id_foreign` (`regional_id`);

--
-- Indeks untuk tabel `kopdes_audits`
--
ALTER TABLE `kopdes_audits`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `kopdes_audits_vacancy_id_unique` (`vacancy_id`);

--
-- Indeks untuk tabel `kopdes_feedbacks`
--
ALTER TABLE `kopdes_feedbacks`
  ADD PRIMARY KEY (`id`),
  ADD KEY `kopdes_feedbacks_vacancy_id_foreign` (`vacancy_id`),
  ADD KEY `kopdes_feedbacks_user_id_foreign` (`user_id`);

--
-- Indeks untuk tabel `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indeks untuk tabel `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indeks untuk tabel `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`),
  ADD KEY `personal_access_tokens_expires_at_index` (`expires_at`);

--
-- Indeks untuk tabel `regionals`
--
ALTER TABLE `regionals`
  ADD PRIMARY KEY (`id`);

--
-- Indeks untuk tabel `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indeks untuk tabel `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_id_card_number_unique` (`id_card_number`),
  ADD KEY `users_regional_id_foreign` (`regional_id`);

--
-- Indeks untuk tabel `vacancy_positions`
--
ALTER TABLE `vacancy_positions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `vacancy_positions_vacancy_id_foreign` (`vacancy_id`);

--
-- Indeks untuk tabel `validations`
--
ALTER TABLE `validations`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `validations_user_id_unique` (`user_id`),
  ADD KEY `validations_job_category_id_foreign` (`job_category_id`),
  ADD KEY `validations_validator_id_foreign` (`validator_id`);

--
-- AUTO_INCREMENT untuk tabel yang dibuang
--

--
-- AUTO_INCREMENT untuk tabel `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT untuk tabel `integrity_reports`
--
ALTER TABLE `integrity_reports`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT untuk tabel `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT untuk tabel `job_applications`
--
ALTER TABLE `job_applications`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT untuk tabel `job_application_positions`
--
ALTER TABLE `job_application_positions`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT untuk tabel `job_categories`
--
ALTER TABLE `job_categories`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT untuk tabel `job_vacancies`
--
ALTER TABLE `job_vacancies`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT untuk tabel `kopdes_audits`
--
ALTER TABLE `kopdes_audits`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT untuk tabel `kopdes_feedbacks`
--
ALTER TABLE `kopdes_feedbacks`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT untuk tabel `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT untuk tabel `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT untuk tabel `regionals`
--
ALTER TABLE `regionals`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT untuk tabel `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT untuk tabel `vacancy_positions`
--
ALTER TABLE `vacancy_positions`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT untuk tabel `validations`
--
ALTER TABLE `validations`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- Ketidakleluasaan untuk tabel pelimpahan (Dumped Tables)
--

--
-- Ketidakleluasaan untuk tabel `integrity_reports`
--
ALTER TABLE `integrity_reports`
  ADD CONSTRAINT `integrity_reports_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `integrity_reports_vacancy_id_foreign` FOREIGN KEY (`vacancy_id`) REFERENCES `job_vacancies` (`id`) ON DELETE CASCADE;

--
-- Ketidakleluasaan untuk tabel `job_applications`
--
ALTER TABLE `job_applications`
  ADD CONSTRAINT `job_applications_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `job_applications_vacancy_id_foreign` FOREIGN KEY (`vacancy_id`) REFERENCES `job_vacancies` (`id`) ON DELETE CASCADE;

--
-- Ketidakleluasaan untuk tabel `job_application_positions`
--
ALTER TABLE `job_application_positions`
  ADD CONSTRAINT `job_application_positions_application_id_foreign` FOREIGN KEY (`application_id`) REFERENCES `job_applications` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `job_application_positions_position_id_foreign` FOREIGN KEY (`position_id`) REFERENCES `vacancy_positions` (`id`) ON DELETE CASCADE;

--
-- Ketidakleluasaan untuk tabel `job_vacancies`
--
ALTER TABLE `job_vacancies`
  ADD CONSTRAINT `job_vacancies_job_category_id_foreign` FOREIGN KEY (`job_category_id`) REFERENCES `job_categories` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `job_vacancies_regional_id_foreign` FOREIGN KEY (`regional_id`) REFERENCES `regionals` (`id`) ON DELETE CASCADE;

--
-- Ketidakleluasaan untuk tabel `kopdes_audits`
--
ALTER TABLE `kopdes_audits`
  ADD CONSTRAINT `kopdes_audits_vacancy_id_foreign` FOREIGN KEY (`vacancy_id`) REFERENCES `job_vacancies` (`id`) ON DELETE CASCADE;

--
-- Ketidakleluasaan untuk tabel `kopdes_feedbacks`
--
ALTER TABLE `kopdes_feedbacks`
  ADD CONSTRAINT `kopdes_feedbacks_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `kopdes_feedbacks_vacancy_id_foreign` FOREIGN KEY (`vacancy_id`) REFERENCES `job_vacancies` (`id`) ON DELETE CASCADE;

--
-- Ketidakleluasaan untuk tabel `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `users_regional_id_foreign` FOREIGN KEY (`regional_id`) REFERENCES `regionals` (`id`) ON DELETE CASCADE;

--
-- Ketidakleluasaan untuk tabel `vacancy_positions`
--
ALTER TABLE `vacancy_positions`
  ADD CONSTRAINT `vacancy_positions_vacancy_id_foreign` FOREIGN KEY (`vacancy_id`) REFERENCES `job_vacancies` (`id`) ON DELETE CASCADE;

--
-- Ketidakleluasaan untuk tabel `validations`
--
ALTER TABLE `validations`
  ADD CONSTRAINT `validations_job_category_id_foreign` FOREIGN KEY (`job_category_id`) REFERENCES `job_categories` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `validations_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `validations_validator_id_foreign` FOREIGN KEY (`validator_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
