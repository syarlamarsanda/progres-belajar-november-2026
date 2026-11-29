<?php

namespace App\Http\Controllers;

use App\Models\JobVacancy;
use Illuminate\Http\Request;

class VacancyController extends Controller
{
    private function format($vacancy)
    {
        return [
            'id' => $vacancy->id,
            'kopdes_name' => $vacancy->kopdes_name,
            'address' => $vacancy->address,
            'description' => $vacancy->description,
            'category' => [
                'id' => $vacancy->category->id,
                'job_category' => $vacancy->category->job_category,
            ],
            'regional' => [
                'id' => $vacancy->regional->id,
                'province' => $vacancy->regional->province,
                'district' => $vacancy->regional->district,
                'village' => $vacancy->regional->village,
            ],
            'available_positions' => $vacancy->positions->map(fn ($position) => [
                'id' => $position->id,
                'position' => $position->position,
                'capacity' => $position->capacity,
                'remaining_quota' => $position->remaining_quota,
            ]),
        ];
    }

    public function index(Request $request)
    {
        $vacancies = JobVacancy::with(['category', 'regional', 'positions'])
            ->when($request->province, fn ($q) => $q->whereHas('regional', fn ($r) => $r->where('province', $request->province)))
            ->when($request->district, fn ($q) => $q->whereHas('regional', fn ($r) => $r->where('district', $request->district)))
            ->orderBy('id')
            ->get();

        return response()->json([
            'status' => 'success',
            'message' => 'Kopdes vacancies retrieved successfully',
            'data' => [
                'vacancies' => $vacancies->map(fn ($vacancy) => $this->format($vacancy)),
            ],
        ]);
    }

    public function show($vacancyId)
    {
        $vacancy = JobVacancy::with(['category', 'regional', 'positions'])->find($vacancyId);

        if (!$vacancy) {
            return response()->json([
                'status' => 'error',
                'message' => 'Vacancy not found',
            ], 404);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'Vacancy details retrieved successfully',
            'data' => [
                'vacancy' => $this->format($vacancy),
            ],
        ]);
    }
}