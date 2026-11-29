<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class KopdesAudit extends Model
{
    protected $guarded = ['id'];
    protected $casts = [
        'last_audited_at'=>'datetime',
    ];

    public function vacancy()
    {
        return $this->belongsTo(JobVacancy::class,'vacancy_id');
    }
}
