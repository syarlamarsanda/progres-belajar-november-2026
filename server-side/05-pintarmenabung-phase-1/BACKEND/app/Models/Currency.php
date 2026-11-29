<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Currency extends Model
{
    protected $guarded = ['id'];

    public function wallets()
    {
        return $this->hasMany(Wallet::class, 'currency_id');
    }
}
