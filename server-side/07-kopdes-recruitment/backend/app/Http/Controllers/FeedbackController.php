<?php

namespace App\Http\Controllers;

use App\Models\JobVacancy;
use Illuminate\Http\Request;

class FeedbackController extends Controller
{
    private function notFound()
    {
        return response()->json([
            'status' => 'error',
            'message' => 'Vacancy not found',
        ], 404);
    }

    public function store(Request $request, $vacancyId)
    {
        $vacancy = JobVacancy::find($vacancyId);

        if (!$vacancy) {
            return $this->notFound();
        }

        $request->validate([
            'rating' => 'required|integer|between:1,5',
            'comment' => 'required|string',
            'is_anonymous' => 'nullable|boolean',
        ]);

        $feedback = $vacancy->feedbacks()->create([
            'user_id' => $request->user()->id,
            'rating' => $request->rating,
            'comment' => $request->comment,
            'is_anonymous' => $request->boolean('is_anonymous'),
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Feedback submitted successfully',
            'data' => [
                'feedback' => [
                    'id' => $feedback->id,
                    'vacancy_id' => $feedback->vacancy_id,
                    'rating' => $feedback->rating,
                    'comment' => $feedback->comment,
                    'is_anonymous' => $feedback->is_anonymous,
                    'created_at' => $feedback->created_at,
                ],
            ],
        ], 201);
    }

    public function index($vacancyId)
    {
        $vacancy = JobVacancy::find($vacancyId);

        if (!$vacancy) {
            return $this->notFound();
        }

        $feedbacks = $vacancy->feedbacks()->with('user')->orderBy('id')->get();

        return response()->json([
            'status' => 'success',
            'message' => 'Feedbacks retrieved successfully',
            'data' => [
                'average_rating' => round((float) $feedbacks->avg('rating'), 1),
                'feedbacks' => $feedbacks->map(fn ($feedback) => [
                    'id' => $feedback->id,
                    'user_name' => $feedback->is_anonymous ? 'Anonymous' : $feedback->user->name,
                    'rating' => $feedback->rating,
                    'comment' => $feedback->comment,
                    'created_at' => $feedback->created_at,
                ]),
            ],
        ]);
    }
}