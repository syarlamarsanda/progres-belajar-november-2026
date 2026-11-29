<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Stadium extends Model
{
    protected $table = 'stadiums';
    protected $guarded = ['id'];
    public $timestamps = false;
    public function sections()
    {
        return $this->hasMany(StadiumSection::class, 'stadium_id');
    }
    public function fixtures()
    {
        return $this->hasMany(Fixture::class, 'stadium_id');
    }
}
