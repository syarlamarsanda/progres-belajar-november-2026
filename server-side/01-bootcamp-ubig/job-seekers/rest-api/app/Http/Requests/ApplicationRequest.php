<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Http\Exceptions\HttpResponseException;

class ApplicationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation()
    {
        if ($this->has('positions') && !is_array($this->positions)) {
            $this->merge([
                'positions' => [$this->positions],
            ]);
        }
    }

    public function rules(): array
    {
        return [
            'vacancy_id' => 'required|exists:job_vacancies,id',
            'positions' => 'required|array',
            'positions.*' => 'exists:available_positions,id',
            'notes' => 'nullable|string',
        ];
    }

    public function messages(): array
    {
        return [
            'positions.required' => 'The position field is required.',
        ];
    }

    protected function failedValidation(Validator $validator)
    {
        throw new HttpResponseException(response()->json([
            'message' => 'Invalid field',
            'errors' => $validator->errors(),
        ], 401));
    }
}
