<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CarController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\ReservationController;
use App\Http\Controllers\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

// Authentication routes
Route::middleware('throttle:60,1')->prefix('auth')->group(function () {
    Route::post('register', [AuthController::class, 'register']);
    Route::post('login', [AuthController::class, 'login']);
    Route::middleware('jwt.auth')->group(function () {
        Route::post('logout', [AuthController::class, 'logout']);
        Route::get('me', [AuthController::class, 'me']);
    });
});

// Protected routes (require JWT authentication)
Route::middleware(['jwt.auth', 'throttle:100,1'])->group(function () {
    // Cars
    Route::get('cars', [CarController::class, 'index']);
    Route::get('cars/{id}', [CarController::class, 'show']);

    // Reservations
    Route::get('reservations', [ReservationController::class, 'index']);
    Route::post('reservations', [ReservationController::class, 'store']);
    Route::get('reservations/{id}', [ReservationController::class, 'show']);
    Route::put('reservations/{id}', [ReservationController::class, 'update']);

    // Payments
    Route::post('payments/process', [PaymentController::class, 'process']);

    // User profile
    Route::put('users/profile', [UserController::class, 'updateProfile']);
});

// Admin routes (require JWT authentication and admin role)
Route::middleware(['jwt.auth', 'admin', 'throttle:100,1'])->prefix('admin')->group(function () {
    // Cars CRUD
    Route::get('cars', [CarController::class, 'index']);
    Route::post('cars', [CarController::class, 'store']);
    Route::get('cars/{id}', [CarController::class, 'show']);
    Route::put('cars/{id}', [CarController::class, 'update']);
    Route::delete('cars/{id}', [CarController::class, 'destroy']);

    // Reservations
    Route::get('reservations', [AdminController::class, 'indexReservations']);
    Route::put('reservations/{id}', [AdminController::class, 'updateReservation']);

    // Users
    Route::get('users', [AdminController::class, 'indexUsers']);

    // Statistics
    Route::get('statistics', [AdminController::class, 'statistics']);
});
