<?php

namespace App\Http\Controllers;

use App\Models\Page;
use App\Models\Section;
use App\Models\SectionField;
use App\Models\Validation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PageController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'title'=>'required|string',
            'slug'=>'required|string|unique:pages,slug'
        ]);

        $page = Page::create([
            'user_id'=>$request->user()->id,
            'title'=>$request->title,
            'slug'=>$request->slug,
            'is_published'=>false,
        ]);

        return response()->json([
            'message'=>'Page created  succesfully',
            'page'=>[
                'id'=>$page->id,
                'title'=>$page->title,
                'slug'=>$page->slug,
                'is_published'=>false,
            ]
        ],201);

    }
    public function addsection(Request $request, $slug)
    {
        $page = Page::where('slug',$slug)
            ->where('user_id', $request->user()->id)
            ->first();
        if(!$page){
            return response()->json([
                'message'=>'Page not found'
            ],404);
        }
        $request->validate([
            'template_id'=>'required|integer|exists:templates,id',
            'position'=>'required|integer|min:1',
        ]);
        DB::beginTransaction();

        Section::where('page_id',$page->id)
            ->where('position','>=',$request->position)
            ->increment('position');
        $section = Section::create([
            'page_id'=>$page->id,
            'template_id'=>$request->template_id,
            'position'=>$request->position,
        ]);

        DB::commit();

        return response()->json([
            'message'=>'Section appended successfully',
            'section'=>[
                'id'=>$section->id,
                'template_id'=>(int)$section->template_id,
                'position'=>(int)$section->position,

            ]
        ],201);

    }
    public function updateFields(Request $request, $slug, $section_id)
    {
        $page =  Page::where('slug',$slug)
            ->where('user_id',$request->user()->id)
            ->first();
        if(!$page){
            return response()->json(['message'=>'Page not found'],404);
        }
        $section = Section::where('id',$section_id)
            ->where('page_id', $page->id)
            ->first();
        if(!$section){
            return response()->json(['message'=>'Section not found'],404);
        }
        $request->validate([
            'fields'=>'required|array',
            'fields.*.template_field_id'=>'required|integer',
            'fields.*.value'=>'required|string'
        ]);

        foreach($request->fields as $field){
            SectionField::updateOrCreate(
                ['section_id'=>$section_id, 'template_field_id'=>$field['template_field_id']],
                ['value'=>$field['value']]
            );
        }
        return response()->json(['message'=>'Fields persisted succesfully'],200);


    }
    public function publish(Request $request, $slug)
    {
        $page = Page::where('slug', $slug)
        ->where('user_id', $request->user()->id)
        ->first();

        if (!$page) {
            return response()->json(['message' => 'Page not found'], 404);
        }

        
        $accepted = Validation::where('user_id', $request->user()->id)
            ->where('status', 'accepted')
            ->exists();

    if (!$accepted) {
        return response()->json([
            'message' => 'Developer profile validation is not accepted yet. Cannot publish page.'
        ], 403);
    }

    $page->update(['is_published' => true]);

    return response()->json(['message' => 'Page published successfully'], 200);

    }


    public function show($slug)
    {
        $page = Page::with(['user', 'sections.fields'])
        ->where('slug', $slug)
        ->where('is_published', true)
        ->first();

        if (!$page) {
            return response()->json(['message' => 'Page not found or not published'], 404);
        }

        $validation = Validation::where('user_id', $page->user_id)
            ->where('status', 'accepted')
            ->first();

        return response()->json([
            'page' => [
                'title' => $page->title,
                'slug' => $page->slug,
                'developer' => [
                    'full_name' => $page->user->full_name,
                    'github_url' => $validation ? $validation->github_url : null,
                ],
                'sections' => $page->sections->map(function ($section) {
                    return [
                        'id' => $section->id,
                        'position' => $section->position,
                        'template_id' => $section->template_id,
                        'fields' => $section->fields->map(function ($field) {
                            return [
                                'template_field_id' => $field->template_field_id,
                                'value' => $field->value,
                            ];
                        }),
                    ];
                }),
            ]
        ], 200);

    }
}
