<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

    class TemplateField extends Model
    {
        protected $guarded = ['id'];

        protected $appends = ['slug'];

        public function template()
        {
            return $this->belongsTo(Template::class, 'template_id');
        }
        public function values()
        {
            return $this->hasMany(SectionFieldValue::class, 'template_field_id');
        }
        public function getSlugAttribute()
        {
            return $this->name;
        }
    }
