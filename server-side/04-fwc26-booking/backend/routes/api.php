<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\FixtureController;
use App\Http\Controllers\WebhookController;
use Illuminate\Support\Facades\Route;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::get('/fixtures', [FixtureController::class, 'index']);
Route::get('/fixtures/{fixtureId}', [FixtureController::class, 'show']);

Route::post('/webhook/payment/paid', [WebhookController::class, 'paymentPaid']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);

    Route::post('/bookings', [BookingController::class, 'store']);
    Route::get('/bookings', [BookingController::class, 'index']);
    Route::get('/bookings/{bookingId}', [BookingController::class, 'show']);
});
