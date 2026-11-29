<?php

use App\Http\Controllers\ApplicationController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\PageController;
use App\Http\Controllers\ServerClusterController;
use App\Http\Controllers\ValidationController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function(){
    Route::post('/auth/register',[AuthController::class, 'Register']);
    Route::post('/auth/login',[AuthController::class, 'Login']);
    Route::get('/server_clusters',[ServerClusterController::class,'index']);
    Route::get('/public/pages/{slug}', [PageController::class, 'show']);

    Route::middleware('auth:sanctum')->group(function(){
        Route::post('/auth/logout',[AuthController::class, 'Logout']);

        Route::post('/validation',[ValidationController::class, 'store']);
        Route::get('/validations',[ValidationController::class, 'index']);
        Route::put('/validations/{id}/review',[ValidationController::class,'review']);

        Route::post('/applications',[ApplicationController::class, 'store']);
        Route::get('/applications',[ApplicationController::class,'index']);

        Route::post('/pages',[PageController::class, 'store']);
        Route::post('/pages/{slug}/sections',[PageController::class, 'addSection']);
        Route::put('/pages/{slug}/sections/{section_id}/fields',[PageController::class, 'updateFields']);
        Route::put('/pages/{slug}/publish', [PageController::class, 'publish']);

    });
});