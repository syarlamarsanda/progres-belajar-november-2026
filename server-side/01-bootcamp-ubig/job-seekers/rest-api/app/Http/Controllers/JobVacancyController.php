<?php

namespace App\Http\Controllers;

use App\Http\Resources\JobVacancyResource;
use App\Models\JobVacancy;
use Illuminate\Http\Request;

class JobVacancyController extends Controller
{
    public function index(Request $request)
    {
        $validation =  $request->user()->validation;

        if(!$validation)
            {
                return response()->json(['vacancies'=>[]],200);
            }
        $vacancies = JobVacancy::with(['jobCategory','availablePositions'])
            ->where('job_category_id',$validation->job_category_id)
            ->get();
        return response()->json([
            'vacancies'=>JobVacancyResource::collection($vacancies)
        ],200);
    }

    public function show($id)
    {
        $vacancy = JobVacancy::with([
            'jobCategory',
            'availablePositions'=>function ($query){
                $query->withCount('jobApplyPositions');
            },
        ])->find($id);

        if(!$vacancy)
            {
                return response()->json(['message'=>'Job vacancy not found'],404);
            }
        return response()->json([
            'vacancy'=>new JobVacancyResource($vacancy)
        ],200);

    }
}
