<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Wallet extends Model
{
    use SoftDeletes;

    protected $guarded = ['id'];

    protected $hidden = ['currency_id','currency'];

    protected $appends = ['currency_code'];

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
    public function currency()
    {
        return $this->belongsTo(Currency::class,'currency_id');
    }
    public function transactions()
    {
        return $this->hasMany(Transaction::class, 'wallet_id');
    }
    public function getCurrencyCodeAttribute()
    {
        return $this->currency->code;
    }
    public function getBalanceAttribute()
    {
        $income = $this->transactions()
            ->whereHas('category', fn ($q) => $q->where('type', 'INCOME'))
            ->sum('amount');
        $expense = $this->transactions()
            ->whereHas('category', fn($q) => $q->where('type', 'EXPENSE'))
            ->sum('amount');
        return (int) $income - (int) $expense;
    }
}
