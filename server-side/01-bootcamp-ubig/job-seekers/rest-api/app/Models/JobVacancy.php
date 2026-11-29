<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class JobVacancy extends Model
{
    protected $guarded = ['id'];
    public $timestamps = false;
    protected $table = 'job_vacancies';

    public function jobApplyPositions()
    {
        return $this->hasMany(JobApplyPosition::class, 'job_vacancy_id');
    }
    public function jobCategory()
    {
        return $this->belongsTo(JobCategory::class, 'job_category_id');
    }
    public function availablePositions()
    {
        return $this->hasMany(AvailablePosition::class, 'job_vacancy_id');
    }
    public function jobApplySocieties()
    {
        return $this->hasMany(JobApplySociety::class,'job_vacancy_id');
    }
}
