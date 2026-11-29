<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Validation extends Model
{
    protected $guarded = ['id'];
    public $timestamps = false;
    protected $table = 'validations';

    public function society()
    {
        return $this->belongsTo(Society::class, 'society_id');
    }
    public function validator()
    {
        return $this->belongsTo(Validator::class, 'validator_id');
    }
    public function jobCategory()
    {
        return $this->belongsTo(JobCategory::class, 'job_category_id');
    }
}
