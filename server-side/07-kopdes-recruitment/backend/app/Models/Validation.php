<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Validation extends Model
{
    protected $guarded = ['id'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
    public function category()
    {
        return $this->belongsTo(JobCategory::class, 'job_category_id');
    }
    public function validator()
    {
        return $this->belongsTo(User::class,'validator_id');
    }

}
