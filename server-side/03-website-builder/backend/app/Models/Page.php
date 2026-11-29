<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Page extends Model
{
    protected $guarded = ['id'];

    public function sections()
    {
        return $this->hasMany(PageSection::class, 'page_id')->orderBy('position');
    }
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}
