<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Http\Exceptions\HttpResponseException;
use League\Uri\Http;
use Override;

class ValidationRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'job_category_id'=>'required|exists:job_categories,id',
            'work_experience'=>'nullable|string',
            'job_position'=>'nullable|string',
            'reason_accepted'=>'nullable|string',
        ];
    }

    #[Override]
    protected  function failedValidation(Validator $validator)
    {
        throw new HttpResponseException(response()->json([
            'message'=>'Invalid field',
            'errors'=>$validator->errors(),
        ],401));
    }
    
}
