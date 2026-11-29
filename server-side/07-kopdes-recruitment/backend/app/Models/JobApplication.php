<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class JobApplication extends Model
{
    protected $guarded = ['id'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
    public function vacancy()
    {
        return $this->belongsTo(JobVacancy::class);
    }
    public function positions()
    {
        return $this->hasMany(JobApplicationPosition::class, 'application_id');
    }
}
