<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\TransitController;

Route::get('/', [TransitController::class, 'index']);
Route::post('/login', [TransitController::class, 'login'])->middleware('throttle:6,1');
Route::post('/logout', [TransitController::class, 'logout']);
Route::post('/driver/trips/{trip}', [TransitController::class, 'update'])->middleware('auth');

Route::get('/data/trips', fn () => response()->json(\App\Models\Trip::orderBy('departure')->get()));

Route::get('/register', [\App\Http\Controllers\AccountController::class, 'registerPage'])->middleware('guest')->name('register');
Route::post('/register', [\App\Http\Controllers\AccountController::class, 'register'])->middleware(['guest','throttle:5,1']);
Route::get('/login', [\App\Http\Controllers\AccountController::class, 'loginPage'])->middleware('guest')->name('login');
Route::get('/admin/login', [\App\Http\Controllers\AccountController::class, 'loginPage'])->name('admin.login');
Route::prefix('admin')->middleware(['auth', \App\Http\Middleware\RequireAdmin::class])->group(function () {
 Route::get('/', [\App\Http\Controllers\AdminController::class, 'index'])->name('admin.index');
 Route::get('/data', [\App\Http\Controllers\AdminController::class, 'data']);
 Route::post('/users/{user}/approve', [\App\Http\Controllers\AdminController::class, 'approve'])->middleware('throttle:30,1');
 Route::post('/trips/{trip}', [\App\Http\Controllers\AdminController::class, 'update'])->middleware('throttle:30,1');
});
