<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SectionFieldValue extends Model
{
    protected $guarded = ['id'];
    
    public function section()
    {
        return $this->belongsTo(PageSection::class, 'page_section_id');
    }
    public function field()
    {
        return $this->belongsTo(TemplateField::class, 'template_field_id');
    }
}
