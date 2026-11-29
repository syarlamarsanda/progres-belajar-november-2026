<?php

namespace App\Models;   
use Illuminate\Foundation\Auth\User as Authenticatable;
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
    public function validation()
    {
        return $this->hasOne(Validation::class, 'society_id');
    }
    public function jobApplySocieties()
    {
        return $this->hasMany(JobApplySociety::class, 'society_id');
    }
    public function jobApplyPositions()
    {
        return $this->hasMany(JobApplyPosition::class, 'society_id');
    }
}
