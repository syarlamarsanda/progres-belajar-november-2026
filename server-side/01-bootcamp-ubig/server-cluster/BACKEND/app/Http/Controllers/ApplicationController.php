<?php

namespace App\Http\Controllers;

use App\Models\Application;
use App\Models\ServerCluster;
use App\Models\Validation;
use Illuminate\Http\Request;

class ApplicationController extends Controller
{
    public function store(Request $request)
    {
        $user = $request->user();

        $validation = Validation::where('user_id',$user->id)
            ->where('status','accepted')
            ->first();
        if(!$validation)
            {
                return response()->json(['message'=>'Your profile validation must be accepted by auditor before applying'],403);
            }
        $request->validate([
            'cluster_id'=>'required|integer|exists:server_clusters,id',
            'months'=>'required|integer',
            'notes'=>'nullable|string',
        ]);
        $cluster = ServerCluster::find($request->cluster_id);

        if(!in_array((int) $request->months, $cluster->available_months)){
            return response()->json([
                'message'=>'Invalid field',
                'errors'=> [
                    'months'=>['The selected months tenure is not available for this server cluster. ']
                ]
            ], 422);
        }
        $nominal = $cluster->price /$request->months;

        if($nominal > $validation->monthly_income){
            return response()->json([
                'message'=>'Monthly income insufficient for this server cluster lease plan'
            ],422);
        }

        $punyaAktif = Application::where('user_id',$user->id)
            ->whereIn('status',['pending','accepted'])
            ->exists();

        if($punyaAktif)
            {
                return response()->json([
                    'message'=>'User already holds an active lease agreement'
                ],400);
            }
        $application = Application::create([
            'user_id'=>$user->id,
            'server_cluster_id'=>$cluster->id,
            'months'=>$request->months,
            'monthly_nominal'=>round($nominal, 2),
            'notes'=>$request->notes,
        ]);
        return response()->json([
            'message'=>'Applying for server cluster financing successful',
            'application'=>[
                'id'=>$application->id,
                'cluster_id'=>$cluster->id,
                'months'=>(int)$application->months,
                'monthly_nominal'=>number_format($nominal, 2, '.',''),
                'status'=>'pending',
            ]
        ],201);
    }

    public function index(Request $request)
    {
        $applications = Application::with('cluster')
            ->where('user_id',$request->user()->id)
            ->get();
        $data = $applications->map(function($app){
            return [
                'id'=>$app->id,
                'cluster'=>[
                    'id'=>$app->cluster->id,
                    'name'=>$app->cluster->name,
                    'category'=>$app->cluster->category,
                    'price'=>$app->cluster->price,
                ],
                'months'=>$app->months,
                'months_nominal'=>$app->monthy_nominal,
                'status'=>$app->status,
                'notes'=>$app->notes,
                'created_at'=>$app->created_at->format('Y-m-d H:i:s'),
            ];

        });
        return response()->json([
            'applications'=>$data
        ],200);
        
    }
}
