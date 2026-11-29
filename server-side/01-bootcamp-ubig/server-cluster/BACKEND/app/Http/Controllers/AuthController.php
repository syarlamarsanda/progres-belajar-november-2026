<?php

namespace App\Http\Controllers;

use App\Http\Requests\RegisterRequest;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $request->validate([
            'full_name'=>'required|string',
            'username'=>'required|string|unique:users,username',
            'password'=>'required|string|min:6',
        ]);

        $user = User::create([
            'full_name'=>$request->full_name,
            'username'=>$request->username,
            'password'=>$request->password,
            'role'=>'developer',
        ]);

        $token = $user->createToken('token')->plainTextToken;

        return response()->json([
            'message'=>'Registration succesful',
            'user'=> [
                'id'=>$user->id,
                'full_name'=>$user->full_name,
                'username'=>$user->username,
                'role'=>$user->role,
            ],
            'token'=>$token,
        ],201);
    }
    public function Login(Request $request)
    {
        $request->validate([
            'username'=>'required|string',
            'password'=>'required|string',
        ]);

        $user = User::where('username',$request->username)->first();

        if(!$user || !Hash::check($request->password, $user->password))
            {
                return response()->json([
                    'message'=>'Username or password incorrect'
                ],401);
            }
        
        $token = $user->createToken('token')->plainTextToken;

        return response()->json([
            'message'=>'Login succesful',
            'user'=> [
                'id'=>$user->id,
                'full_name'=>$user->full_name,
                'username'=>$user->username,
                'role'=>$user->role,
            ],
            'token'=>$token,
        ],200);

    }

    public function Logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message'=>'Logout succesful',
        ],200);

    }

    public function register(RegisterRequest $request)
    {
        
    }
}
