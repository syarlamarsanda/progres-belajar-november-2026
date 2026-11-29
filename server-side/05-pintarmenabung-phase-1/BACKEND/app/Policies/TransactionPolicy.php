<?php

namespace App\Policies;

use App\Models\Transaction;
use App\Models\User;

class TransactionPolicy
{
    public function own(User $user, Transaction $transaction):bool
    {
        return $user->id === $transaction->wallet->user_id;
    }
}
