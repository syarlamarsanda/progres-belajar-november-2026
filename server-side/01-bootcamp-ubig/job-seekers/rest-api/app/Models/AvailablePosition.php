<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AvailablePosition extends Model
{
    protected $table = 'available_positions';
    protected $guarded = ['id'];
    public $timestamps = false;

    public function jobApplyPositions()
    {
        return $this->hasMany(JobApplyPosition::class, 'position_id');
    }
    public function jobVacancy()
    {
        return $this->belongsTo(JobVacancy::class, 'job_vacancy_id');
    }
}
