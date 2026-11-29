<?php

namespace App\Http\Controllers;

use App\Models\Validation;
use Illuminate\Http\Request;

class ValidationController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'github_url'=>'required|url',
            'tech_stack'=>'required|string',
            'monthly_income'=>'required|numeric'
        ]);

        $sudahAda = Validation::where('user_id', $request->user()->id)
            ->whereIn('status',['pending','accepted'])
            ->exists();

        if($sudahAda)
            {
                return response()->json(['message'=>'A validation request has already been submitted and is either pending or already approved'], 400);
            }
        
        Validation::create([
            'user_id'=>$request->user()->id,
            'github_url'=>$request->github_url,
            'tech_stack'=>$request->tech_stack,
            'monthly_income'=>$request->monthly_income,
        ]);

        return response()->json(['message'=>'Request data validation sent successful'],200);
    }

    public function index(Request $request)
    {
        $validation = Validation::with('auditor:id,full_name')
            ->where('user_id', $request->user()->id)
            ->orderBy('id','desc')
            ->first();

        return response()->json(['validation'=>$validation],200);
    }

    public function review(Request $request, $id)
    {
        if($request->user()->role !== 'auditor')
            {
                return response()->json(['Auditor access required'], 403);
            }
        $request->validate([
            'status'=>'required|in:accepted,declined',
            'auditor_notes'=>'required|nullable|string',
        ]);
        $validation = Validation::find($id);

        if(!$validation)
            {
                return response()->json(['message'=>'Validation not found'],404);
            }
        
        $validation->update([
            'status'=>$request->status,
            'auditor_notes'=>$request->auditor_notes,
            'auditor_id'=>$request->auditor_id,
        ]);

        return response()->json(['message'=>'Validation status updated succesfully'],200);


    }
}
