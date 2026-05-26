<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ProductoController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login'])->name('login');

Route::get('/productos', [ProductoController::class, 'index']);     
Route::get('/productos/{id}', [ProductoController::class, 'show']); 


Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);
    
    Route::post('/productos', [ProductoController::class, 'store']); 
    Route::post('/pedidos', [PedidoController::class, 'store']);
});