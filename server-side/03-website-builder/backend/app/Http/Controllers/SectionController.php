<?php

namespace App\Http\Controllers;

use App\Models\PageSection;
use Illuminate\Http\Request;

class SectionController extends Controller
{
    private function formatFields(PageSection $section)
    {
        $fields = [];

        foreach($section->template->fields as $field){
            $value = $section->values->firstWhere('template_field_id', $field_id);

            $fields[] = [
                'id' => $field->id,
                'name'=> $field->name,
                'slug'=>$field->slug,
                'type'=>$field->type,
                'value'=>$value ? $value->value : null,
            ];
        }
        return $fields;
    }
}
