<?php

namespace App\Http\Controllers;

use App\Models\Spot;
use App\Models\Vaccine;
use Carbon\Carbon;
use Illuminate\Http\Request;

class SpotController extends Controller
{
    public function index(Request $request)
    {
        $vaccines = Vaccine::all();

        $spots = $request->user()->regional->spots()->with('vaccines')->get();

        $data = $spots->map(function ($spot) use ($vaccines){
            $available = [];

            foreach($vaccines as $vaccine){
                $available[$vaccine->name] = $spot->vaccines->contains('id', $vaccine->id);
            }
            return [
                'id'=>$spot->id,
                'name'=>$spot->name,
                'address'=>$spot->address,
                'serve'=>$spot->serve,
                'capacity'=>$spot->capacity,
                'available_vaccines'=>$available,
            ];
        });
        return response()->json(['spots'=>$data],200);
    }
    public function show(Request $request, $spot_id)
    {
        $spot = Spot::find($spot_id);
        
        if(!$spot){
            return response([
                'message'=>'Spot not found'
            ],404);
        }
            $date  = $request->query('date')
                ? Carbon::parse($request->query('date'))
                : Carbon::today();

            $count = $spot->vaccinations()
                ->whereDate('date',$date)
                ->count();
            return response()->json([
                'date'=>$date->format('F d, Y'),
                'spot'=>[
                    'id'=>$spot->id,
                    'name'=>$spot->name,
                    'address'=>$spot->address,
                    'serve'=>$spot->serve,
                    'capacity'=>$spot->capacity,
                ],
                'vaccinations_count'=>$count,
            ],200);
        

    }
}
