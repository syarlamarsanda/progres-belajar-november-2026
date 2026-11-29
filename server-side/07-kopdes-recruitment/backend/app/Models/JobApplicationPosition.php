<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class JobApplicationPosition extends Model
{
    protected $guarded = ['id'];

    public function application()
    {
        return $this->belongsTo(JobApplication::class, 'application_id');
    }
    public function position()
    {
        return $this->belongsTo(VacancyPosition::class,'position_id');
    }
}
