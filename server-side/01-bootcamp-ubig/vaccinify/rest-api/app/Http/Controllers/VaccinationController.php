<?php

namespace App\Http\Controllers;

use App\Http\Requests\VaccinationRequest;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Http\Resources\VaccinationResource;

class VaccinationController extends Controller
{
    public function store(VaccinationRequest $request)
    {
        $society = $request->user();

        $accepted = $society->consultations()
            ->where('status','accepted')
            ->exists();
        if(!$accepted)
            {
                return response()->json(['message'=>'Your consultation must be accepted by doctor before'],401);
            }
        return DB::transaction(function () use ($request, $society) {
            $vaccinations = $society->vaccinations()
                ->orderBy('Dose')
                ->lockForUpdate()
                ->get();
        
        if($vaccinations->count()>=2){
            return response()->json(['message'=>'Society has been 2x vaccinated'],401);
        }
        if($vaccinations->count() == 1){
            $firstDate = Carbon::parse($vaccinations->first()->date);
            $newDate = Carbon::parse($request->date);

            if($newDate->lt($firstDate->copy()->addDays(30))){
                return response()->json([
                    'message'=>'Wait at least +30 days from 1st Vaccination'
                ],401);
            }
        }
        $dose =  $vaccinations->count() + 1;
        $society->vaccinations()->create([
            'dose'=>$dose,
            'date'=>$request->date,
            'spot_id'=>$request->spot_id,
        ]);
        return response()->json(['message'=>($dose == 1 ? 'First':'Second') . ' vaccination registered successful'],200);
        });
    }
    public function index(Request $request)
    {
        $vaccinations = $request->user()->vaccinations()
            ->with(['spot.regional', 'vaccine', 'doctor'])
            ->orderBy('dose')
            ->get();

        $first = $vaccinations->firstWhere('dose', 1);
        $second = $vaccinations->firstWhere('dose', 2);

        return response()->json([
            'vaccinations' => [
                'first' => $first ? new VaccinationResource($first) : null,
                'second' => $second ? new VaccinationResource($second) : null,
            ]
        ], 200);
    }
}
