<?php

namespace App\Http\Controllers\v1;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;

class Login extends Controller

{
    public function index()

    {

        return Inertia::render('Login');

    }


    public function store(Request $request) {

    
    $data = $request->validate([
    'email' => ['required', 'email'],
    'password' => ['required', 'string']

    ]);

    $user = User::where('email', $request->email)->first();

    if ($user !== null && $user->email && Hash::check($data['password'], $user->password)) {

        Auth::login($user);
        $request->session()->regenerate();

        return redirect()->route("Dashboard");
        
    } 

    return redirect()->back()
    ->withErrors([
        'email' => 'E-mail ou senha incorretos.'
    ]);


    }


    public function destroy(Request $request) {


    Auth::logout();

    // invalida meu cookie de sessão, faz com que a session seja encerrada
    $request->session()->invalidate();

    // regenera o token de CSRF, assim protegendo de possiveis ataques de falsas requisições
    $request->session()->regenerateToken();


    return redirect("/");






    }
}