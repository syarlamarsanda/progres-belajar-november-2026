<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use App\Models\FixtureTicket;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class BookingController extends Controller
{
    private $relations = [
        'fixtureTicket.fixture.homeTeam',
        'fixtureTicket.fixture.awayTeam',
        'fixtureTicket.fixture.stadium',
        'fixtureTicket.stadiumSection',
    ];

    public function store(Request $request)
    {
        Booking::expireOverdue();

        $request->validate([
            'fixture_ticket_id' => 'required|integer|exists:fixture_tickets,id',
            'quantity' => 'required|integer|min:1',
        ]);

        $quantity = (int) $request->quantity;

        $booking = DB::transaction(function () use ($request, $quantity) {
            $ticket = FixtureTicket::lockForUpdate()->find($request->fixture_ticket_id);

            if ($ticket->remaining_quota < $quantity) {
                return null; 
            }
            $ticket->remaining_quota = $ticket->remaining_quota - $quantity;
            $ticket->save();

            $subtotal = $ticket->price * $quantity;
            $serviceFee = $subtotal * 0.05;
            $total = $subtotal + $serviceFee;

            $booking = Booking::create([
                'user_id' => $request->user()->id,
                'fixture_ticket_id' => $ticket->id,
                'booking_reference' => 'TEMP',
                'currency' => $ticket->currency,
                'quantity' => $quantity,
                'subtotal_amount' => $subtotal,
                'service_fee' => $serviceFee,
                'total_amount' => $total,
                'payment_status' => 'PENDING',
                'payment_expired_at' => now()->addSeconds(30),
            ]);

            $booking->booking_reference = 'BK-' . $booking->created_at->format('ymd') . '-' . str_pad($booking->id, 4, '0', STR_PAD_LEFT);
            $booking->save();

            return $booking;
        });

        if (!$booking) {
            return response()->json([
                'status' => 'error',
                'message' => 'Not enough quota available',
            ], 409);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'Booking created successfully',
            'data' => [
                'booking' => [
                    'booking_reference' => $booking->booking_reference,
                    'subtotal_amount' => $booking->subtotal_amount,
                    'service_fee' => $booking->service_fee,
                    'total_amount' => $booking->total_amount,
                    'quantity' => $booking->quantity,
                    'fixture_ticket_id' => $booking->fixture_ticket_id,
                    'payment_status' => $booking->payment_status,
                    'payment_expired_at' => $booking->payment_expired_at,
                    'created_at' => $booking->created_at,
                    'id' => $booking->id,
                ],
            ],
        ], 201);
    }
    public function index(Request $request)
    {
        Booking::expireOverdue();

        $bookings = $request->user()->bookings()
            ->with($this->relations)
            ->orderBy('id')
            ->get();

        return response()->json([
            'status' => 'success',
            'message' => 'Bookings retrieved successfully',
            'data' => [
                'bookings' => $bookings,
            ],
        ], 200);
    }
    public function show(Request $request, $bookingId)
    {
        Booking::expireOverdue();

        $booking = Booking::with($this->relations)->find($bookingId);

        if (!$booking) {
            return response()->json([
                'status' => 'error',
                'message' => 'Booking not found',
            ], 404);
        }
        if ($request->user()->cannot('view', $booking)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Forbidden access',
            ], 403);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'Booking details retrieved successfully',
            'data' => [
                'booking' => $booking,
            ],
        ], 200);
    }
}
