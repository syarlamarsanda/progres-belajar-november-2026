<?php

namespace App\Http\Controllers;

use App\Http\Requests\ApplicationRequest;
use App\Models\AvailablePosition;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ApplicationController extends Controller
{
    public function store(ApplicationRequest $request)
    {
        $society = $request->user();

        $validation = $society->validation;

        if (!$validation || $validation->status !== 'accepted') {
            return response()->json([
                'message' => 'Your data validator must be accepted by validator before'
            ], 401);
        }

        $alreadyApplied = $society->jobApplySocieties()
            ->where('job_vacancy_id', $request->vacancy_id)
            ->exists();

        if ($alreadyApplied) {
            return response()->json([
                'message' => 'Application for a job can only be once'
            ], 401);
        }

        return DB::transaction(function () use ($request, $society) {
            $positionIds = array_unique($request->positions);

            $positions = AvailablePosition::where('job_vacancy_id', $request->vacancy_id)
                ->whereIn('id', $positionIds)
                ->withCount('jobApplyPositions')
                ->lockForUpdate()
                ->get();

            if ($positions->count() !== count($positionIds)) {
                return response()->json([
                    'message' => 'Position is not available in this job vacancy'
                ], 401);
            }

            foreach ($positions as $position) {
                if ($position->job_apply_positions_count >= $position->apply_capacity) {
                    return response()->json([
                        'message' => 'Position ' . $position->position . ' has reached the maximum apply'
                    ], 401);
                }
            }

            $today = now()->toDateString();

            $apply = $society->jobApplySocieties()->create([
                'job_vacancy_id' => $request->vacancy_id,
                'notes' => $request->notes,
                'date' => $today,
            ]);

            foreach ($positions as $position) {
                $apply->jobApplyPositions()->create([
                    'society_id' => $society->id,
                    'job_vacancy_id' => $request->vacancy_id,
                    'position_id' => $position->id,
                    'date' => $today,
                ]);
            }

            return response()->json([
                'message' => 'Applying for job successful'
            ], 200);
        });
    }

    public function index(Request $request)
    {
        $applies = $request->user()->jobApplySocieties()
            ->with(['jobVacancy.jobCategory', 'jobApplyPositions.position'])
            ->get();

        $data = $applies->map(function ($apply) {
            return [
                'id' => $apply->jobVacancy->id,
                'category' => $apply->jobVacancy->jobCategory,
                'company' => $apply->jobVacancy->company,
                'address' => $apply->jobVacancy->address,
                'date' => $apply->date,
                'position' => $apply->jobApplyPositions->map(function ($applyPosition) use ($apply) {
                    return [
                        'position' => $applyPosition->position->position,
                        'apply_status' => $applyPosition->status,
                        'notes' => $apply->notes,
                    ];
                }),
            ];
        });

        return response()->json(['vacancies' => $data], 200);
    }
}
