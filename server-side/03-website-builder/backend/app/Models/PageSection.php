<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PageSection extends Model
{
    protected $guarded = ['id'];

    public function template()
    {
        return $this->belongsTo(Template::class, 'template_id');
    }
    public function page()
    {
        return $this->belongsTo(Page::class, 'page_id');
    }
    public function values()
    {
        return $this->hasMany(SectionFieldValue::class,'page_section_id');
    }
}
