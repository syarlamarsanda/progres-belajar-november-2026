<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Section extends Model
{
    protected $guarded = ['id'];

    public function fields()
    {
        return $this->hasMany(SectionField::class, 'section_id');
    }
}
