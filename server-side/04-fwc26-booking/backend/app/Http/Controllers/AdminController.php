<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use App\Models\Fixture;
use App\Models\FixtureTicket;
use App\Models\Stadium;
use App\Models\Team;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AdminController extends Controller
{
    public function showLogin()
    {
        return view('admin.login');
    }
    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);
        $credentials['is_admin'] = 1;

        if (!Auth::attempt($credentials)) {
            return back()
                ->withErrors(['email' => 'Email or password incorrect'])
                ->onlyInput('email');
        }

        $request->session()->regenerate();

        return redirect()->route('dashboard');
    }
    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('login');
    }
    public function dashboard()
    {
        Booking::expireOverdue();

        $totalTicketsSold = Booking::where('payment_status', 'PAID')->sum('quantity');
        $totalRemainingQuota = FixtureTicket::sum('remaining_quota');
        $totalRevenue = Booking::where('payment_status', 'PAID')->sum('total_amount');

        return view('admin.dashboard', [
            'totalTicketsSold' => $totalTicketsSold,
            'totalRemainingQuota' => $totalRemainingQuota,
            'totalRevenue' => $totalRevenue,
        ]);
    }

    public function fixtures()
    {
        Booking::expireOverdue();

        $fixtures = Fixture::with(['homeTeam', 'awayTeam', 'stadium', 'fixtureTickets.stadiumSection'])
            ->orderBy('match_datetime')
            ->orderBy('id')
            ->get();

        return view('admin.fixtures', ['fixtures' => $fixtures]);
    }
    public function stadiums()
    {
        $stadiums = Stadium::with(['sections' => function ($query) {
            $query->orderBy('id');
        }])->orderBy('name')->get();

        return view('admin.stadiums', ['stadiums' => $stadiums]);
    }
    public function teams()
    {
        $teams = Team::orderBy('name')->get();

        return view('admin.teams', ['teams' => $teams]);
    }
}
