<?php

namespace App\Http\Controllers;

use App\Http\Requests\ValidationRequest;
use App\Http\Resources\ValidationResource;
use App\Models\Validation;
use Illuminate\Http\Request;

class ValidationController extends Controller
{
    public function store(ValidationRequest $request)
    {
        $society =  $request->user();

        if($society->validation()->exists())
            {
                return response()->json([
                    'message'=>'You have already requested data validation'
                ],401);
            }
        $society->validation()->create([
            'job_category_id'=>$request->job_category_id,
            'work_experience'=>$request->work_experience,
            'job_position'=>$request->job_position,
            'reason_accepted'=>$request->reason_accepted,
        ]);
        return response()->json([
            'message'=>'Request data validation sent successful'
        ],200);
    }
    public function index(Request $request)
    {
        $validation = $request->user()->validation()->with('validator')->first();

        return response()->json([
            'validation'=>$validation?new ValidationResource($validation):null
        ],200);
    }
}
