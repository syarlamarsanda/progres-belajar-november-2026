<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Http\Exceptions\HttpResponseException;
use Override;

class RegisterRequest extends FormRequest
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
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'full_name' => ['required'],
            'bio' => ['required', 'max:100'],
            'username' => ['required', 'min:3', 'unique:users,username', 'regex:/^[a-zA-Z0-9._]+$/'],
            'password' => ['required', 'min:6'],
            'is_private' => ['boolean'],
        ];
    }
    #[Override]
    protected function failedValidation(Validator $validator)
    {
        throw new HttpResponseException(response()->json([
            'message'=>'Invalid field',
            'errors'=>$validator->errors(),
        ],422));
    }
}
