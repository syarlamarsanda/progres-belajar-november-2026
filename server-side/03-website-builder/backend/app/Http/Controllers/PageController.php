<?php

namespace App\Http\Controllers;

use App\Models\Page;
use Illuminate\Http\Request;

class PageController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'title'=>'required|string',
            'slug'=>'required|string|unique:pages,slug|regex:/^[a-z0-9-]+$/',
            'summary'=>'nullable|string',
        ]);

        $page = Page::create([
            'user_id'=>$request->user()->id,
            'title'=>$request->title,
            'slug'=>$request->slug,
            'summary'=>$request->summary ?? '',
        ]);

        return response()->json([
            'status'=>'success',
            'message'=>'Page created successful',
            'data'=>$page,
        ],201);
    }

    public function index(Request $request)
    {
        $pages = $request->user()->pages()->get();

        return response()->json([
            'status'=>'success',
            'message'=>'Get all pages successful',
            'data'=>[
                'pages'=>$pages
            ],
        ],200);
    }

    public function update(Request $request, $slug)
    {
        $page = Page::where('slug', $slug)->first();

        if(!$page){
            return response()->json([
                'status'=>'error',
                'message'=>'Not found',
            ],404);
        }
        
        if($request->user()->cannot('update',$page)){
            return response()->json([
                'status'=>'error',
                'message'=>'Forbidden access',
            ],403);
        }

        $request->validate([
            'title'=>'sometimes|string',
            'slug'=>'sometimes|string|regex:/^[a-z0-9-]+$/|unique:pages,slug,'.$page->id,
            'summary'=>'sometimes|nullable|string',
        ]);
        
        if($request->has('title')){
            $page->title =$request->title;
        }
        if($request->has('slug')){
            $page->slug = $request->slug;
        }
        if($request->has('summary')){
            $page->summary = $request->summary ?? '';
        }
        $page->save();

        return response()->json([
            'status'=>'success',
            'message'=>'Page updated successful',
            'data'=>$page,
        ],200);
    }
    public function destroy(Request $request, $slug)
    {
        $page = Page::where('slug',$slug)->first();

        if(!$page){
            return response()->json([
                'status'=>'error',
                'message'=>'Not found',
            ],404);
        }
        if ($request->user()->cannot('delete',$page)){
            return response()->json([
                'status'=>'error',
                'message'=>'Forbidden access',
            ],403);
        }
        $page->delete();

        return response()->json([
            'status'=>'success',
            'message'=>'Page deleted successful',
        ],200);
    }

    public function show(Request $request, $slug)
    {
        $page = Page::with(['sections.template.fields', 'sections.values'])
            ->where('slug',$slug)
            ->first();
        if(!$page)
            {
                return response()->json([
                    'status'=>'error',
                    'message'=>'Not found',
                ],404);
            }
        
        if($request->user()->cannot('view',$page)){
            return response()->json([
                'status'=>'error',
                'message'=>'Forbidden access',
            ],403);
        }
        
        $sections = [];

        foreach($page->sections as $section)
            {
                $fields = [];    

                foreach($section->template->fields as $field){
                    $value = $section->values->firstWhere('template_field_id', $field->id);

                    $fields[] = [
                        'id'=>$field->id,
                        'name'=>$field->name,
                        'slug'=>$field->name,
                        'type'=>$field->type,
                        'value'=>$value ? $value->value : null,
                    ];
                }

                $sections[] = [
                    'id' => $section->id,
                    'position' => $section->position,
                    'template' => [
                        'id' => $section->template->id,
                        'name' => $section->template->name,
                        'slug' => $section->template->slug,
                    ],
                    'fields' => $fields,
                ];
                
            }
            return response()->json([
                'status'=>'success',
                'message'=>'Get page successful',
                'data'=>[
                    'id'=>$page->id,
                    'user_id'=>$page->user_id,
                    'title'=>$page->title,
                    'slug'=>$page->slug,
                    'summary'=>$page->summary,
                    'sections'=>$sections,
                    'created_at'=>$page->created_at,
                    'updated_at'=>$page->updated_at,
                ],
            ], 200);
    }
}
