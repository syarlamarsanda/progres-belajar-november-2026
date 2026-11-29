<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class KopdesFeedback extends Model
{
    protected $table = 'kopdes_feedbacks';
    protected $guarded = ['id'];

    protected $casts = [
        'is_anonymous' => 'boolean',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
    public function vacancy()
    {
        return $this->belongsTo(JobVacancy::class, 'vacancy_id');
    }
}
