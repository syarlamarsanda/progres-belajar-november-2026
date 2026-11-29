<?php

namespace Database\Seeders;

use App\Models\ServerCluster;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ClusterSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        ServerCluster::create(['name' => 'Dell PowerEdge R760 Bare Metal', 'category' => 'bare_metal', 'price' => 1200, 'available_months' => [12, 24, 36]]);
        ServerCluster::create(['name' => 'HPE ProLiant DL380 Bare Metal', 'category' => 'bare_metal', 'price' => 900, 'available_months' => [6, 12, 24]]);
        ServerCluster::create(['name' => 'NVIDIA A100 4x Cluster', 'category' => 'gpu_cluster', 'price' => 3000, 'available_months' => [12, 24]]);
        ServerCluster::create(['name' => 'NVIDIA H100 8x SXM5 Cluster', 'category' => 'gpu_cluster', 'price' => 4800, 'available_months' => [6, 12, 24, 36]]);
        ServerCluster::create(['name' => 'AMD MI300X GPU Cluster', 'category' => 'gpu_cluster', 'price' => 5500, 'available_months' => [12, 24]]);
    }
}
