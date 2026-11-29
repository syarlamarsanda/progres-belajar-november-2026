<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Page extends Model
{
    protected $guarded = ['id'];
    protected $casts = ['is_published'=>'boolean'];
    
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
    public function sections()
    {
        return $this->hasMany(Section::class, 'page_id')->orderBy('position');
    }
}
