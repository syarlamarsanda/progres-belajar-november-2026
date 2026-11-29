<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $data = $request->validate([
            'id_card_number'=>'required|digits:16|unique:users,id_card_number',
            'name'=>'required',
            'born_date'=>'required|date_format:Y-m-d',
            'gender'=>'required|in:male,female',
            'address'=>'required',
            'regional_id'=>'required|exists:regionals,id',
            'password'=>'required|min:6',
        ]);
        $user = User::create($data);
        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'status'=>'success',
            'message'=>'Registration successfully',
            'data'=>[
                'user'=>array_merge($user->toArray(), ['token'=>$token]),
            ],
        ],201);
    }

    public function login(request $request)
    {
        $request->validate([
            'id_card_number'=>'required',
            'password'=>'required',
        ]);
        $user = User::where('id_card_number', $request->id_card_number)->first();

        if (!$user || !Hash::check($request->password, $user->password)){
            return response()->json([
                'status'=>'error',
                'message'=>'ID card number or password incorrect',
            ],401);
        }
        $token = $user->createToken('auth_token')->plainTextToken;
        $user->load('regional');

        return response()->json([
            'status'=>'success',
            'message'=>'Logged in successfully',
            'data'=> [
                'user'=> array_merge($user->toArray(), ['token'=>$token]),
            ],
        ]);
    }
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'status'=>'success',
            'message'=>'Logout successfully',
        ]);
    }
}
