<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Transaction extends Model
{
    protected $guarded = ['id'];

    public function wallet()
    {
        return $this->belongsTo(Wallet::class, 'wallet_id');
    }
    public function category()
    {
        return $this->belongsTo(Category::class, 'category_id');
    }

}
