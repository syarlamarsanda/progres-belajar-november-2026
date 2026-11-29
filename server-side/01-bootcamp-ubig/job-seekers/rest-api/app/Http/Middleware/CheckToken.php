<?php

namespace App\Http\Middleware;

use App\Models\Society;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckToken
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $token = $request->query('token');

        if(!$token){
            return response()->json(['message'=>'Unauthorized user'],401);
        }

        $society =  Society::where('login_tokens', $token)->first();

        if(!$society)
            {
                return response()->json(['message'=>'Unauthorized user'],401);
            }
        
        $request->setUserResolver(function () use  ($society){
            return $society;
        });

        return  $next($request);
    }
}
