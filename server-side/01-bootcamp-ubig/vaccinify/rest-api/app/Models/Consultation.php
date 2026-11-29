<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Consultation extends Model
{
    protected $table = 'consultations';
    public $timestamps = false;
    protected $guarded = ['id'];

    public function society()
    {
        return $this->belongsTo(Society::class, 'society_id');
    }

    public function doctor()
    {
        return $this->belongsTo(Medical::class, 'doctor_id');
    }   
}
