<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\PageController;
use App\Http\Controllers\TemplateController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('register',[AuthController::class,'register']);
Route::post('login',[AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function(){
    Route::post('/logout',[AuthController::class,'logout']);

    Route::post('/pages',[PageController::class,'store']);
    Route::get('/pages',[PageController::class,'index']);
    Route::get('/pages/{slug}',[PageController::class,'show']);
    Route::put('/pages/{slug}',[PageController::class,'update']);
    Route::delete('/pages/{slug}',[PageController::class,'destroy']);

    Route::get('/templates',[TemplateController::class, 'index']);
    Route::get('/templates/{slug}',[TemplateController::class, 'show']);
});
