<?php

namespace App\Http\Controllers;

use App\Models\Follow;
use App\Models\User;
use Illuminate\Http\Request;

class UserController extends Controller
{
    public function index(Request $request)
    {
        $me = $request->user();

        $followedIds = Follow::where('follower_id', $me->id)
            ->pluck('following_id');

        $users = User::where('id', '!=', $me->id)
            ->whereNotIn('id', $followedIds)
            ->get();

        return response()->json([
            'users' => $users,
        ], 200);
    }
    public function show(Request $request, $username)
    {
        $me = $request->user();

        $user = User::where('username', $username)
            ->withCount([
                'posts',
                'followers' => function ($query) {
                    $query->where('follow.is_accepted', 1);
                },
                'following' => function ($query) {
                    $query->where('follow.is_accepted', 1);
                },
            ])
            ->first();

        if (!$user) {
            return response()->json([
                'message' => 'User not found',
            ], 404);
        }

        $isYourAccount = $user->id == $me->id;

        $follow = Follow::where('follower_id', $me->id)
            ->where('following_id', $user->id)
            ->first();

        if (!$follow) {
            $followingStatus = 'not-following';
        } elseif ($follow->is_accepted) {
            $followingStatus = 'following';
        } else {
            $followingStatus = 'requested';
        }

        $data = [
            'id' => $user->id,
            'full_name' => $user->full_name,
            'username' => $user->username,
            'bio' => $user->bio,
            'is_private' => $user->is_private,
            'created_at' => $user->created_at,
            'is_your_account' => $isYourAccount,
            'following_status' => $followingStatus,
            'posts_count' => $user->posts_count,
            'followers_count' => $user->followers_count,
            'following_count' => $user->following_count,
        ];

        $canSeePosts = !$user->is_private || $followingStatus == 'following' || $isYourAccount;

        if ($canSeePosts) {
            $data['posts'] = $user->posts()
                ->with('attachments')
                ->orderBy('created_at', 'desc')
                ->orderBy('id', 'desc')
                ->get();
        }

        return response()->json($data, 200);
    }

    
}
