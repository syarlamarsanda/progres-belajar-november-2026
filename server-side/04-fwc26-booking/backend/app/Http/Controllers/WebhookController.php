<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use Illuminate\Http\Request;

class WebhookController extends Controller
{
    public function paymentPaid(Request $request)
    {
        Booking::expireOverdue();

        $request->validate([
            'booking_reference' => 'required|string|exists:bookings,booking_reference',
            'payment_method' => 'required|string',
            'payment_paid_at' => 'required|date_format:Y-m-d H:i:s',
        ]);

        $booking = Booking::where('booking_reference', $request->booking_reference)->first();
        
        if ($booking->payment_status === 'EXPIRED') {
            return response()->json([
                'status' => 'error',
                'message' => 'Booking has expired',
            ], 409);
        }

        $booking->payment_status = 'PAID';
        $booking->payment_method = $request->payment_method;
        $booking->payment_paid_at = $request->payment_paid_at;
        $booking->save();

        return response()->json([
            'status' => 'success',
            'message' => 'Webhook triggered successfully',
            'data' => [
                'booking' => [
                    'id' => $booking->id,
                    'fixture_ticket_id' => $booking->fixture_ticket_id,
                    'booking_reference' => $booking->booking_reference,
                    'currency' => $booking->currency,
                    'quantity' => $booking->quantity,
                    'subtotal_amount' => $booking->subtotal_amount,
                    'service_fee' => $booking->service_fee,
                    'total_amount' => $booking->total_amount,
                    'payment_status' => $booking->payment_status,
                    'payment_expired_at' => $booking->payment_expired_at,
                    'payment_paid_at' => $booking->payment_paid_at,
                    'payment_method' => $booking->payment_method,
                    'created_at' => $booking->created_at,
                ],
            ],
        ], 200);
    }
}
