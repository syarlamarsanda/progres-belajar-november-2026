# Progres Belajar November 2026

Syarla Marsanda | SMKS Cyber Media Jakarta
Bidang Lomba: Web Technologies (persiapan LKS, bootcamp pra-LKS UBIG)

Isi repo ini kumpulan latihan dan simulasi LKS yang aku kerjain selama bulan November 2026. Server side pakai Laravel 12 (REST API + Sanctum), frontend pakai React (Vite), client side pakai HTML, CSS, sama JavaScript canvas.

## Server Side

| Tanggal | Project | Isi |
| --- | --- | --- |
| 9 - 12 Nov | [Bootcamp UBIG](server-side/01-bootcamp-ubig) | Installment API, Observatory API, Job Seekers, Vaccinify, Server Cluster |
| 13 Nov | [Facegram](server-side/02-facegram) | REST API post, follow, user + frontend React |
| 19 Nov | [Website Builder](server-side/03-website-builder) | REST API template, page, section |
| 20 Nov | [FWC26 Booking](server-side/04-fwc26-booking) | Fixture, booking, webhook, panel admin + frontend React |
| 23 - 24 Nov | [PintarMenabung Phase 1](server-side/05-pintarmenabung-phase-1) | REST API wallet, transaksi, kategori, mata uang, laporan |
| 24 Nov | [PintarMenabung Phase 2](server-side/06-pintarmenabung-phase-2) | Frontend React: overview, detail wallet, transfer, chart doughnut, shortcut keyboard |
| 25 - 26 Nov | [Kopdes Recruitment](server-side/07-kopdes-recruitment) | Simulasi pekan 4: auth, citizen validation, job vacancy, job application, feedback, public transparency, panel admin Blade |

## Client Side

| Tanggal | Project | Isi |
| --- | --- | --- |
| 17 - 18 Nov | [Mini Catcher](client-side/01-mini-catcher) | Game canvas sederhana |
| 18 Nov | [Phytons](client-side/02-phytons) | Latihan module client side |
| 18 - 19 Nov | [Checkers](client-side/03-checkers) | Game checkers 2D pakai canvas |
| 24 - 25 Nov | [Government Bureaucracy](client-side/04-government-bureaucracy) | Graph editor canvas: create, move, connect, toggle closed, BFS path finding, pan & zoom, save image |
| 26 Nov | [Network Topology](client-side/05-network-topology) | Network visualizer: BFS minimum hop, anycast, step BFS, reachability TTL, toggle offline, persistence, PWA |

## Cara Jalanin

Project Laravel:

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
```

Kalau ada file `db-dump.sql`, import dulu ke MySQL sebelum jalanin.

Project React:

```bash
npm install
npm run dev
```

Project client side cukup buka `index.html` di browser. Buat PWA di Network Topology, buka lewat localhost (misalnya Live Server).
