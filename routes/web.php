<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\v1\Login;
use App\Http\Controllers\v1\Home;
use App\Http\Controllers\v1\Cadastro;


Route::middleware('guest')->group(function () {

    Route::get('/', [Login::class, 'index'])->name('login');

    Route::post('/login', [Login::class, 'store']);

    Route::get('/cadastro', [Cadastro::class, 'index'])
        ->name('cadastro');

    Route::post('/cadastrar', [Cadastro::class, 'store']);

});



Route::middleware('auth')->group(function () {

    Route::get('/home', [Home::class, 'index'])
        ->name('Dashboard');


    
    Route::post('/criar', [Home::class, 'create']);

    Route::delete('/apagar', [Home::class, 'delete']);

    Route::put('/editar', [Home::class, 'edit']);




    Route::post('/sair', [Login::class, 'destroy']);
        

});



