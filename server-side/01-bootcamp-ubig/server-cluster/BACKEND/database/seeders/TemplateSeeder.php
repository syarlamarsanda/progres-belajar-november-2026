<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TemplateSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('templates')->insert([
            ['id'=> 1, 'name'=> 'API Gateway'],
            ['id'=> 2, 'name'=> 'Microservice'],
            ['id'=> 3, 'name'=> 'Network Topology'],
        ]);

        DB::table('template_fields')->insert([
            ['id'=> 1, 'template_id' => 1, 'name'=>'Gateway Port', 'type'=>'port'],
            ['id'=> 2, 'template_id' => 1, 'name'=>'Gateway URL', 'type'=>'url'],
            ['id'=> 3, 'template_id' => 2, 'name'=>'Service Port', 'type'=>'port'],
            ['id'=> 4, 'template_id' => 2, 'name'=>'Health Check URL', 'type'=>'url'],
            ['id'=> 12, 'template_id' => 3, 'name'=>'VPC CIDR Block', 'type'=>'ipv4_cidr'],
            ['id'=> 13, 'template_id' => 3, 'name'=>'Load Balancer Mode', 'type'=>'text'],
        ]);

    }
}
