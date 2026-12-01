<?php

namespace App\Http\Controllers\v1;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Inertia\Inertia;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;

class Cadastro extends Controller

{
    public function index() {



    return Inertia::render('Cadastro');


    }


    public function store(Request $request) {


    $dadosCadastro = $request->validate([
        'nome'=>['string'],
        'email'=>['string'],
        'password'=>['required']
    ]);

    $user = User::where("email", $request->email)->first();


    if ( $user!== null && $request->email === $user->email) {

      
        return redirect("/");


    }


    User::create([
    'name' => $request->nome,
    'email' => $request->email,
    'password' => Hash::make($request->password)
    ]);

    Auth::login($user);

    $request->session()->regenerate();

    return redirect("/home");

    







    
}

}
