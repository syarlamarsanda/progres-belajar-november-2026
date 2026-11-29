<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ConsultationController;
use App\Http\Controllers\SpotController;
use App\Http\Controllers\VaccinationController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function(){
    Route::post('/auth/login',[AuthController::class,'login']);
    Route::post('/auth/logout',[AuthController::class,'logout']);

    Route::middleware('auth.token')->group(function(){
        Route::post('/consultations', [ConsultationController::class, 'store']);
        Route::get('/consultations', [ConsultationController::class,'index']);
        Route::get('/spots',[SpotController::class, 'index']);
        Route::get('/spots/{spot_id}',[SpotController::class, 'show']);
        Route::post('/vaccinations',[VaccinationController::class, 'store']);
        Route::get('/vaccinations', [VaccinationController::class, 'index']);

    });

});