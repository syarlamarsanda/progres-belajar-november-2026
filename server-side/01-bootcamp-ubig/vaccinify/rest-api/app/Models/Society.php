<?php

namespace App\Models;
use Illuminate\Foundation\Auth\User as Authenticatable;

use Illuminate\Database\Eloquent\Model;

class Society extends Authenticatable
{
    protected $table = 'societies';
    public $timestamps = false;
    protected $guarded = ['id'];
    protected $hidden = ['password','login_tokens'];

    public function regional()
    {
        return $this->belongsTo(Regional::class, 'regional_id');
    }
    public function consultations()
    {
        return $this->hasMany(Consultation::class, 'society_id');
    }
    public function vaccinations()
    {
        return $this->hasMany(Vaccination::class, 'society_id');
    }

}
