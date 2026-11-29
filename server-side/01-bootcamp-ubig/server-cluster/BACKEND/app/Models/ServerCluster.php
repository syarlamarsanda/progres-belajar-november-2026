<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ServerCluster extends Model
{
    protected $guarded = ['id'];
    protected $hidden = ['created_at','updated_at'];
    protected $casts = ['available_months'=> 'array'];
}
