<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class IntegrityReport extends Model
{
    protected $guarded = ['id'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
    public function vacancy()
    {
        return $this->belongsTo(JobVacancy::class,'vacancy_id');
    }
}
