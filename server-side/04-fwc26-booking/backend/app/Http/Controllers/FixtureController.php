<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use App\Models\Fixture;

class FixtureController extends Controller
{
    public function index()
    {
        $fixtures = Fixture::with(['homeTeam', 'awayTeam', 'stadium'])
            ->orderBy('match_datetime')
            ->orderBy('id')
            ->get();

        return response()->json([
            'status' => 'success',
            'message' => 'Fixtures retrieved successfully',
            'data' => [
                'fixtures' => $fixtures,
            ],
        ], 200);
    }

    public function show($fixtureId)
    {
        Booking::expireOverdue();

        $fixture = Fixture::with(['fixtureTickets.stadiumSection', 'homeTeam', 'awayTeam', 'stadium'])
            ->find($fixtureId);

        if (!$fixture) {
            return response()->json([
                'status' => 'error',
                'message' => 'Fixture not found',
            ], 404);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'Fixture details retrieved successfully',
            'data' => [
                'fixture' => $fixture,
            ],
        ], 200);
    }
}
