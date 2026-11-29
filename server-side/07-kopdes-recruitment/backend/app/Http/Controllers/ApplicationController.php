<?php

namespace App\Http\Controllers;

use App\Models\JobApplication;
use App\Models\VacancyPosition;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class ApplicationController extends Controller
{
    private function format($application, $withDescription = false)
    {
        $vacancy = [
            'id' => $application->vacancy->id,
            'kopdes_name' => $application->vacancy->kopdes_name,
            'address' => $application->vacancy->address,
        ];

        if ($withDescription) {
            $vacancy['description'] = $application->vacancy->description;
        }

        $vacancy['regional'] = [
            'id' => $application->vacancy->regional->id,
            'province' => $application->vacancy->regional->province,
            'district' => $application->vacancy->regional->district,
            'village' => $application->vacancy->regional->village,
        ];

        return [
            'id' => $application->id,
            'application_reference' => $application->application_reference,
            'notes' => $application->notes,
            'application_status' => $application->application_status,
            'created_at' => $application->created_at,
            'vacancy' => $vacancy,
            'applied_positions' => $application->positions->map(fn ($applied) => [
                'id' => $applied->position->id,
                'position' => $applied->position->position,
                'status' => $applied->status,
            ]),
        ];
    }

    public function store(Request $request)
    {
        $request->validate([
            'vacancy_id' => 'required|exists:job_vacancies,id',
            'positions' => 'required|array|min:1',
            'positions.*' => [
                'integer',
                'distinct',
                Rule::exists('vacancy_positions', 'id')->where('vacancy_id', $request->vacancy_id),
            ],
            'notes' => 'nullable|string',
        ]);

        $user = $request->user();

        if (!$user->validation || $user->validation->status !== 'ACCEPTED') {
            return response()->json([
                'status' => 'error',
                'message' => 'Your data validation must be accepted by validator before applying',
            ], 403);
        }

        $application = DB::transaction(function () use ($request, $user) {
            if (JobApplication::where('user_id', $user->id)->lockForUpdate()->exists()) {
                return null;
            }

            $positions = VacancyPosition::whereIn('id', $request->positions)->lockForUpdate()->get();

            if ($positions->contains(fn ($position) => $position->remaining_quota <= 0)) {
                return null;
            }

            $application = JobApplication::create([
                'user_id' => $user->id,
                'vacancy_id' => $request->vacancy_id,
                'application_reference' => 'TMP-' . uniqid(),
                'notes' => $request->notes,
                'application_status' => 'PENDING',
            ]);

            $application->update([
                'application_reference' => 'APP-' . now('Asia/Jakarta')->format('ymd') . '-' . str_pad($application->id, 4, '0', STR_PAD_LEFT),
            ]);

            foreach ($positions as $position) {
                $application->positions()->create([
                    'position_id' => $position->id,
                    'status' => 'PENDING',
                ]);

                $position->decrement('remaining_quota');
            }

            return $application;
        });

        if (!$application) {
            return response()->json([
                'status' => 'error',
                'message' => 'Not enough quota available or application already submitted',
            ], 409);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'Job application submitted successfully',
            'data' => [
                'application' => [
                    'id' => $application->id,
                    'application_reference' => $application->application_reference,
                    'vacancy_id' => $application->vacancy_id,
                    'notes' => $application->notes,
                    'application_status' => $application->application_status,
                    'created_at' => $application->created_at,
                ],
            ],
        ], 201);
    }

    public function index(Request $request)
    {
        $applications = JobApplication::with(['vacancy.regional', 'positions.position'])
            ->where('user_id', $request->user()->id)
            ->orderBy('id')
            ->get();

        return response()->json([
            'status' => 'success',
            'message' => 'Applications retrieved successfully',
            'data' => [
                'applications' => $applications->map(fn ($application) => $this->format($application)),
            ],
        ]);
    }

    public function show(Request $request, $applicationId)
    {
        $application = JobApplication::with(['vacancy.regional', 'positions.position'])->find($applicationId);

        if (!$application) {
            return response()->json([
                'status' => 'error',
                'message' => 'Application not found',
            ], 404);
        }

        if ($request->user()->cannot('own', $application)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Forbidden access',
            ], 403);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'Application details retrieved successfully',
            'data' => [
                'application' => $this->format($application, true),
            ],
        ]);
    }
}