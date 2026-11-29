<?php

use App\Http\Controllers\AdminController;
use Illuminate\Support\Facades\Route;

Route::get('/', fn () => redirect('/dashboard'));

Route::middleware('guest')->group(function () {
    Route::get('/login', [AdminController::class, 'loginForm']);
    Route::post('/login', [AdminController::class, 'login']);
});

Route::middleware('auth')->group(function () {
    Route::post('/logout', [AdminController::class, 'logout']);
    Route::get('/dashboard', [AdminController::class, 'dashboard']);

    Route::get('/vacancies', [AdminController::class, 'vacancies']);
    Route::get('/regionals', [AdminController::class, 'regionals']);

    Route::get('/validations', [AdminController::class, 'validations']);
    Route::put('/validations/{validationId}', [AdminController::class, 'updateValidation']);

    Route::get('/audits', [AdminController::class, 'audits']);
    Route::put('/audits/{auditId}', [AdminController::class, 'updateAudit']);
    Route::put('/feedbacks/{feedbackId}/response', [AdminController::class, 'respondFeedback']);
});