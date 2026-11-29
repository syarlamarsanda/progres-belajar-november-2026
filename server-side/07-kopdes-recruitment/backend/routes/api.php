<?php

use App\Http\Controllers\ApplicationController;
use App\Http\Controllers\AuditController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\FeedbackController;
use App\Http\Controllers\VacancyController;
use App\Http\Controllers\ValidationController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('/register',[AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::get('/audits',[AuditController::class,'index']);

Route::middleware('auth:sanctum')->group(function(){
    Route::post('/logout', [AuthController::class,'logout']);

    Route::get('/vacancies',[VacancyController::class,'index']);
    Route::get('/vacancies/{vacancyId}',[VacancyController::class,'show']);

    Route::post('/validations',[ValidationController::class,'store']);
    Route::get('/validations',[ValidationController::class,'show']);

    Route::post('/vacancies/{vacancyId}/feedbacks',[FeedbackController::class,'store']);
    Route::get('/vacancies/{vacancyId}/feedbacks',[FeedbackController::class,'index']);

    Route::post('/audits/reports',[AuditController::class,'storeReport']);

    Route::post('/applications', [ApplicationController::class, 'store']);
    Route::get('/applications', [ApplicationController::class, 'index']);
    Route::get('/applications/{applicationId}', [ApplicationController::class, 'show']);
});