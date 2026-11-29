<?php

namespace Database\Seeders;

use App\Models\JobVacancy;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class JobVacancySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $vacancy1 = JobVacancy::create([
            'job_category_id' => 1,
            'company' => 'PT. Maju Mundur Sejahtera',
            'address' => 'Jln. Gotong Royong No. 12, DKI Jakarta',
            'description' => 'Lowongan pekerjaan untuk beberapa posisi di bidang IT',
        ]);
        $vacancy1->availablePositions()->create([
            'position' => 'Web Developer',
            'capacity' => 2,
            'apply_capacity' => 15,
        ]);
        $vacancy1->availablePositions()->create([
            'position' => 'Mobile Developer',
            'capacity' => 1,
            'apply_capacity' => 10,
        ]);
        $vacancy1->availablePositions()->create([
            'position' => 'UI/UX Designer',
            'capacity' => 1,
            'apply_capacity' => 1,
        ]);
        $vacancy2 = JobVacancy::create([
            'job_category_id' => 1,
            'company' => 'PT. Teknologi Nusantara',
            'address' => 'Jln. Sudirman No. 45, DKI Jakarta',
            'description' => 'Dibutuhkan tenaga IT untuk proyek sistem informasi',
        ]);
        $vacancy2->availablePositions()->create([
            'position' => 'Backend Developer',
            'capacity' => 3,
            'apply_capacity' => 20,
        ]);
        $vacancy2->availablePositions()->create([
            'position' => 'Network Engineer',
            'capacity' => 2,
            'apply_capacity' => 5,
        ]);
        $vacancy3 = JobVacancy::create([
            'job_category_id' => 2,
            'company' => 'PT. Bangun Jaya Abadi',
            'address' => 'Jln. Cemara No. 234, West Java',
            'description' => 'Lowongan untuk proyek pembangunan gedung perkantoran',
        ]);
        $vacancy3->availablePositions()->create([
            'position' => 'Site Engineer',
            'capacity' => 2,
            'apply_capacity' => 10,
        ]);
        $vacancy3->availablePositions()->create([
            'position' => 'Drafter',
            'capacity' => 1,
            'apply_capacity' => 5,
        ]);

        $vacancy4 = JobVacancy::create([
            'job_category_id' => 3,
            'company' => 'CV. Hijau Lestari',
            'address' => 'Jln. Thamrin No. 547, West Java',
            'description' => 'Dibutuhkan petugas lapangan untuk program penghijauan',
        ]);
        $vacancy4->availablePositions()->create([
            'position' => 'Field Officer',
            'capacity' => 3,
            'apply_capacity' => 10,
        ]);

        $vacancy5 = JobVacancy::create([
            'job_category_id' => 4,
            'company' => 'Studio Kreatif Indonesia',
            'address' => 'Jln. Juanda No. 16, DKI Jakarta',
            'description' => 'Lowongan untuk tim desain dan ilustrasi',
        ]);
        $vacancy5->availablePositions()->create([
            'position' => 'Graphic Designer',
            'capacity' => 2,
            'apply_capacity' => 8,
        ]);
        $vacancy5->availablePositions()->create([
            'position' => 'Illustrator',
            'capacity' => 1,
            'apply_capacity' => 4,
        ]);
    }
}
