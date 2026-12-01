<?php

namespace App\Http\Controllers\v1;
use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class Home extends Controller

{
    public function index() {

        $user = Auth::user();

        $transacoes= Transaction::where('user_id', $user->id)->get();

        return Inertia::render('Dashboard', [
            'user'=> $user,
            'transacoes'=>$transacoes
        ]);

    }


    public function create(Request $request) {


         $user = Auth::user();
         
        $dados= $request->validate([
            'name'=> ["string"],
            "typeSelected"=> ["string"],
            "value"=> ["string"]
        
        ]);

        Transaction::create([
            'amount'=> $dados['value'],
            'user_id'=> $user->id,
            'description'=> $dados['name'],
            'type'=>$dados['typeSelected'],
            'category_id'=> 1,
            'data'=> now()
        ]);
    }


    public function delete(Request $request) {


    Transaction::where("id", $request->id)->delete();


    }


    public function edit(Request $request) {

            $user = Auth::user();

           

            $dados= $request->validate([
            'transacaoId'=> ["numeric"],
            'nameEdita'=> ["string"],
            "typeSelectedEdita"=> ["string"],
            "valueEdita"=> ["string"]
        
        ]);

        

        $retorno = Transaction::where("id", $dados["transacaoId"])->where("user_id", $user->id)->update([
           'amount'=> $dados['valueEdita'],
           'type'=>$dados['typeSelectedEdita'],
           'description'=>$dados['nameEdita'],
           'data'=> now()

        ]);

        




    }
}
