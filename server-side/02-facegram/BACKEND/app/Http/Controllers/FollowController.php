<?php

namespace App\Http\Controllers;

use App\Models\Follow;
use App\Models\User;
use Illuminate\Http\Request;

class FollowController extends Controller
{
    public function follow(Request $request, $username)
    {
        $me = $request->user();
        $target = User::where('username', $username)->first();

        if(!$target)
            {
                return response()->json(['message'=>'User not found'],404);
            }
        if($target->id == $me->id){
            return response()->json(['message'=>'You are not allowed to follow yourself'],422);
        }

        $existing = Follow::where('follower_id',$me->id)
            ->where('following_id',$target->id)
            ->first();
        if($existing){
            return response()->json([
                'message'=>'You are already followed',
                'status'=>$existing->is_accepted ? 'following':'requested',
            ],422);
        }

        $isAccepted = $target->is_private ? 0 : 1;

        Follow::create([
            'follower_id'=>$me->id,
            'following_id'=>$target->id,
            'is_accepted'=>$isAccepted,
        ]);

        return response()->json([
            'message'=>'Follow success',
            'status'=>$isAccepted ? 'following':'requested',
        ],200);
    }
    public function unfollow(Request $request, $username)
    {
        $me = $request->user();
        $target = User::where('username',$username)->first();

        if(!$target)
            {
                return response()->json([
                    'message'=>'User not found',
                ],404);
            }
        $follow = Follow::where('follower_id',$me->id)
            ->where('following_id',$target->id)
            ->first();

        if(!$follow)
            {
                return response()->json(['message'=>'You are not following the user'],422);
            }
        
        $follow->delete();

        return response()->noContent();
    }
    public function following(Request $request, $username = null)
    {
        if ($username === null){
            $user = $request->user();
        }else{
            $user = User::where('username', $username)->first();

            if(!$user)
                {
                    return response()->json(['message'=>'User not found',],404);
                }
        }

        $following = $user->following()->get()->map(function($item){
            return [
                'id' => $item->id,
                'full_name' => $item->full_name,
                'username' => $item->username,
                'bio' => $item->bio,
                'is_private' => $item->is_private,
                'created_at' => $item->created_at,
                'is_requested' => $item->pivot->is_accepted == 0,
            ];
        });
        return response()->json(['following'=>$following,],200);
    }
    public function accept(Request $request, $username)
    {
        $me = $request->user();
        
        $follower = User::where('username',$username)->first();

        if(!$follower){
            return response()->json(['message'=>'User not found',],404);
        }

        $follow = Follow::where('follower_id',$follower->id)
            ->where('following_id',$me->id)
            ->first();
        
        if(!$follow)
            {
                return response()->json([
                    'message'=>'The user is not following you'
                ],422);
            }
        if($follow->is_accepted){
            return response()->json(['message'=>'Follow request is already accepted'],422);
        }
        $follow->update([
            'is_accepted'=>1,
        ]);
        return response()->json(['message'=>'Follow request accepted'],200);
    }
    public function followers(Request $request, $username)
    {
        $user = User::where('username', $username)->first();

        if (!$user) {
            return response()->json([
                'message' => 'User not found',
            ], 404);
        }

        $followers = $user->followers()->get()->map(function ($item) {
            return [
                'id' => $item->id,
                'full_name' => $item->full_name,
                'username' => $item->username,
                'bio' => $item->bio,
                'is_private' => $item->is_private,
                'created_at' => $item->created_at,
                'is_requested' => $item->pivot->is_accepted == 0,
            ];
        });

        return response()->json([
            'followers' => $followers,
        ], 200);
    }


}
