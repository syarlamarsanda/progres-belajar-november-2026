<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class JobCategory extends Model
{
    protected $guarded = ['id'];

    public function vacancies()
    {
        return $this->hasMany(JobVacancy::class);
    }
}
