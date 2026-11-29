<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PostAttachment extends Model
{
    use HasFactory;

    protected $table = 'post_attachments';
    protected $guarded = ['id'];
    public $timestamps = false;
    protected $hidden = ['post_id'];

    public function post()
    {
        return $this->belongsTo(Post::class, 'post_id');
    }
}
