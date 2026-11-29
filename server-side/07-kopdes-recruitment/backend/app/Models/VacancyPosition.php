<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class VacancyPosition extends Model
{
    protected $guarded = ['id'];

    public function vacancy()
    {
        return $this->belongsTo(JobVacancy::class, 'vacancy_id');
    }
    
}
