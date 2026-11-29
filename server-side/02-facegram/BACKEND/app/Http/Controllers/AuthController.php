<?php

namespace App\Http\Controllers;

use App\Http\Requests\RegisterRequest;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function register(RegisterRequest $request)
    {
        $user = User::create([
            'full_name' => $request->full_name,
            'bio' => $request->bio,
            'username' => $request->username,
            'password' => Hash::make($request->password),
            'is_private' => $request->boolean('is_private'),
        ]);
        $token = $user->createToken('auth.token')->plainTextToken;

        return response()->json([
            'message'=>'Register success',
            'token'=>$token,
            'user'=>$user,
        ],201);
    }
    public function login(Request $request)
    {
        $user = User::where('username',$request->username)->first();

        if(!$user || !Hash::check($request->password, $user->password)){
            return response()->json(['message'=>'Wrong username or password'],401);
        }
        $token = $user->createToken('auth.token')->plainTextToken;

        return response()->json([
            'message'=>'Login success',
            'token'=>$token,
            'user'=>$user,
        ],200);
    }
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'messsage'=>'Logout success',
        ],200);
    }
}
