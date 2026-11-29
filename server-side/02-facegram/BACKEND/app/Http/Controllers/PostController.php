<?php

namespace App\Http\Controllers;

use App\Http\Requests\PostIndexRequest;
use App\Http\Requests\PostRequest;
use App\Models\Post;
use Illuminate\Http\Request;

class PostController extends Controller
{
    public function index(PostIndexRequest $request)
    {
        $page = (int) $request->input('page',0);
        $size = (int) $request->input('size',10);

        $user = $request->user();

        $userIds = $user->following()
            ->wherePivot('is_accepted', 1)
            ->pluck('users.id');

        $userIds->push($user->id);

        $posts = Post::with(['user','attachments'])
            ->whereIn('user_id', $userIds)
            ->orderBy('created_at', 'desc')
            ->orderBy('id', 'desc')
            ->skip($page * $size)
            ->take($size)
            ->get();
        return response()->json([
            'page'=>$page,
            'size'=>$size,
            'posts'=>$posts,
        ],200);
    }
    public function store(PostRequest $request)
    {
        $post = Post::create([
            'caption'=>$request->caption,
            'user_id'=>$request->user()->id,
        ]);

        foreach($request->file('attachments') as $file){
            $path = $file->store('posts','public');

            $post->attachments()->create([
                'storage_path'=>$path,
            ]);
        }
        return response()->json([
            'message'=>'Create post success'
        ],201);
    }
    public function destroy(Request $request, $id)
    {
        $post = Post::find($id);

         if(!$post)
            {
                return response()->json(['message'=>'Post not found'],404);
            }
        if($post->user_id != $request->user()->id){
            return response()->json(['message'=>'Forbidden access'],403);
        }

        $post->delete();

        return response()->noContent();
    }
}
