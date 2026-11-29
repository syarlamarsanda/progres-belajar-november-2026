<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Validation extends Model
{
    protected $guarded = ['id'];
    protected $hidden = ['user_id','auditor_id','created_at','updated_at'];
    protected $casts = ['monthly_income'=> 'float'];

    public function auditor()
    {
        return $this->belongsTo(User::class, 'auditor_id');
    }
}
