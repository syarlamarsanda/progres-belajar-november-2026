<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function index(Request $request)
    {
        $categories = Category::when($request->type, fn ($q) => $q->where('type', strtoupper($request->type)))->get();
        return response()->json([
            'status'=>'success',
            'message'=>'Get all categories successful',
            'data'=> [
                'categories'=>$categories,
            ]
        ]);
    }
}
