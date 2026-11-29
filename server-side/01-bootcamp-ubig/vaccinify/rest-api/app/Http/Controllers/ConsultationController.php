<?php

namespace App\Http\Controllers;

use App\Http\Requests\ConsultationRequest;
use App\Http\Resources\ConsultationResource;
use Illuminate\Http\Request;

class ConsultationController extends Controller
{
    public function store(ConsultationRequest $request)
    {
        $society = $request->user();

        if ($society->consultations()->exists())
            {
                return response()->json([
                    'message'=>'You have already requested consultation'
                ],401);
            }
        $society->consultations()->create([
            'disease_history'=>$request->disease_history,
            'current_symptoms'=>$request->current_symptoms,
        ]);
        return response()->json([
            'message'=>'Request consultation sent successful'
        ],200);
    }
    public function index(Request $request)
    {
        $consultation = $request->user()
            ->consultations()
            ->with('doctor')
            ->latest('id')
            ->first();
        return response()->json([
            'consultation'=>$consultation ? new  ConsultationResource($consultation) : null,
        ],200); 
    }
  
}
