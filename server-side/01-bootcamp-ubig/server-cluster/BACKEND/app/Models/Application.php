<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Application extends Model
{
    protected $guarded = ['id'];

    public function cluster()
    {
        return $this->belongsTo(ServerCluster::class, 'server_cluster_id');
    }
}
