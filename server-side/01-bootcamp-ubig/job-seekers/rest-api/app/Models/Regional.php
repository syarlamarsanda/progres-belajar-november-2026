<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Regional extends Model
{
    protected $table = 'regionals';
    protected $guarded = ['id'];
    public $timestamps = false;

    public function societies()
    {
        return $this->hasMany(Society::class, 'regional_id');
    }
    
}
