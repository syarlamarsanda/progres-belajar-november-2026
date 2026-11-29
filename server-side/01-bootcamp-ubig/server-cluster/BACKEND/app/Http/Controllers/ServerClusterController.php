<?php

namespace App\Http\Controllers;

use App\Models\ServerCluster;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ServerClusterController extends Controller
{
    public function index(Request $request)
    {
        $validator = Validator::make($request->all(),
        [
            'category'=>'nullable|in:bare_metal,gpu_cluster',
            'max_price'=>'nullable|numeric',
            'sort_by'=>'nullable|in:price,name',
            'order'=>'nullable|in:asc,desc',
        ]);

        if ($validator->fails())
            {
                return response()->json(['message'=>'Invalid query parameters'],422);
            }
        
        $clusters = ServerCluster::query()
            ->when($request->category, function($query, $category)
            {
                $query->where('category',$category);
            })
            ->when($request->max_price, function($query, $max)
            {
                $query->where('price', '<=', $max);
            })
            ->orderBy($request->input('sort_by','price'), $request->input('order','asc'))
            ->get();

        return response()->json(['clusters'=>$clusters],200);

    }
}
