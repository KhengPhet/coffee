<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// ROOT
Route::get('/', function () {
    return auth()->check()
        ? redirect('/dashboard')
        : redirect('/login');
});

// LOGIN
Route::get('/login', [AuthController::class, 'LoginPage'])
    ->middleware('guest')
    ->name('login');

Route::post('/login', [AuthController::class, 'login'])
    ->middleware('guest');

// PROTECTED
Route::middleware('auth')->group(function () {

    // DASHBOARD
    Route::get('/dashboard', function () {
        return Inertia::render('Admin/Dashboard');
    });

    // PRODUCTS
    Route::post('/products', [ProductController::class, 'store'])
        ->name('products.store');

    Route::get('/products', [ProductController::class, 'index'])
        ->name('products.index');

    // CATEGORIES
    Route::get('/categories', [CategoryController::class, 'index'])
        ->name('categories.index');

    Route::post('/categories', [CategoryController::class, 'store'])
        ->name('categories.store');

    Route::put('/categories/{category}', [CategoryController::class, 'update'])
    ->name('categories.update');

    Route::delete('/categories/{category}', [CategoryController::class, 'destroy'])
        ->name('categories.destroy');

    // POS
    Route::get('/pos', function () {
        return Inertia::render('Cashier/POS');
    });

    // LOGOUT
    Route::post('/logout', [AuthController::class, 'logout']);
});
