<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StadiumSection extends Model
{
    protected $guarded = ['id'];
    public $timestamps = false;
    public function stadium()
    {
        return $this->belongsTo(Stadium::class, 'stadium_id');
    }
}
