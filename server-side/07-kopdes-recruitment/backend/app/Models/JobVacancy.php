<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class JobVacancy extends Model
{
    protected $guarded = ['id'];

    public function category()
    {
        return $this->belongsTo(JobCategory::class,'job_category_id');
    }
    public function regional()
    {
        return $this->belongsTo(Regional::class);
    }
    public function positions()
    {
        return $this->hasMany(VacancyPosition::class, 'vacancy_id');
    }
    public function audit()
    {
        return $this->hasOne(KopdesAudit::class, 'vacancy_id');
    }
    public function feedbacks(){
        return $this->hasMany(KopdesFeedback::class, 'vacancy_id');
    }
}
