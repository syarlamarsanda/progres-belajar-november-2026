<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::create([
            'full_name' => 'Admin Auditor',
            'username' => 'admin_auditor',
            'password'=>'AuditorPassword123!',
            'role'=>'auditor',
        ]);

        User::create([
            'full_name'=>'Alex Mercer',
            'username'=>'alexm',
            'password'=>'password123',
            'role'=>'developer',
        ]);

        $this->call([
        ClusterSeeder::class,
        TemplateSeeder::class,
        ]);

    }
    
}
