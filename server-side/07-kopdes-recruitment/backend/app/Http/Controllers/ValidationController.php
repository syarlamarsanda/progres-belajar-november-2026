<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ValidationController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'job_category_id' => 'required|exists:job_categories,id',
            'work_experience' => 'nullable|string',
            'job_position' => 'required|string',
            'reason_accepted' => 'required|string',
        ]);

        $user = $request->user();

        if ($user->validation) {
            return response()->json([
                'status' => 'error',
                'message' => 'Validation request can only be submitted once',
            ], 409);
        }

        $validation = $user->validation()->create($data);

        return response()->json([
            'status' => 'success',
            'message' => 'Validation request submitted successfully',
            'data' => [
                'validation' => $validation->fresh(),
            ],
        ], 201);
    }

    public function show(Request $request)
    {
        $validation = $request->user()->validation()->with(['category', 'validator'])->first();

        if (!$validation) {
            return response()->json([
                'status' => 'error',
                'message' => 'Validation request not found',
            ], 404);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'Validation retrieved successfully',
            'data' => [
                'validation' => [
                    'id' => $validation->id,
                    'status' => $validation->status,
                    'work_experience' => $validation->work_experience,
                    'job_position' => $validation->job_position,
                    'reason_accepted' => $validation->reason_accepted,
                    'validator_notes' => $validation->validator_notes,
                    'category' => [
                        'id' => $validation->category->id,
                        'job_category' => $validation->category->job_category,
                    ],
                    'validator' => $validation->validator ? [
                        'id' => $validation->validator->id,
                        'name' => $validation->validator->name,
                        'role' => $validation->validator->role,
                    ] : null,
                ],
            ],
        ]);
    }
}