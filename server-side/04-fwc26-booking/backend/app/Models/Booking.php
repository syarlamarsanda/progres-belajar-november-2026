<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;

class Booking extends Model
{
    protected $guarded = ['id'];

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
    public function fixtureTicket()
    {
        return $this->belongsTo(FixtureTicket::class, 'fixture_ticket_id');
    }
    public static function expireOverdue()
    {
        $overdue = self::where('payment_status', 'PENDING')
            ->where('payment_expired_at', '<=', now())
            ->get();
            
        foreach ($overdue as $booking) {
            DB::transaction(function () use ($booking) {
                $changed = self::where('id', $booking->id)
                    ->where('payment_status', 'PENDING')
                    ->update(['payment_status' => 'EXPIRED']);

                if ($changed) {
                    FixtureTicket::where('id', $booking->fixture_ticket_id)
                        ->increment('remaining_quota', $booking->quantity);
                }
            });
        }
    }
}
