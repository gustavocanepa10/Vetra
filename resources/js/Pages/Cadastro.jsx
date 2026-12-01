
import React, {useState} from "react";
import {router} from "@inertiajs/react"

const Cadastro = () =>  {



    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("")

    const [nome, setNome] = useState("");


    function cadastro(e) {

        e.preventDefault();

        const dados = {
            email,
            password,
            nome
        }

        const dadosEnviados = router.post("/cadastrar", dados);

    }

    return (
            <div className="w-screen h-screen flex justify-center items-center ">
    
    
                <div>
    
                <div  className="flex justify-between items-center" >
                <h1 className="text-2xl">
                    Cadastro
                </h1>
    
                
                </div>
    
                <form type="submit" onSubmit={cadastro} className="flex flex-col gap-3">
                
                <div>
                    
                </div>
    
    
                <div className="flex gap-3 items-center">
                     <label   htmlFor="email">
                    E-mail :
                </label>
    
                <input value={email} onChange={(e) => setEmail(e.target.value)} className="border-2 rounded-md p-1 focus-outline-none  border-slate-400" type="email" id="email"   placeholder="Digite seu email aqui" />
                </div>
    
    
                <div className="flex gap-3 items-center">
                     <label   htmlFor="email">
                    Senha :
                </label>
    
                <input value={password} onChange={(e) => setPassword(e.target.value)} className="border-2 rounded-md p-1 focus-outline-none  border-slate-400" type="password" id="password"   placeholder="Digite sua senha aqui" />
                </div>

                <div className="flex gap-3 items-center">
                     <label   htmlFor="email">
                    Nome :
                </label>
    
                <input value={nome} onChange={(e) => setNome(e.target.value)} className="border-2 rounded-md p-1 focus-outline-none  border-slate-400" type="text" id="nome"   placeholder="Digite sua senha aqui" />
                </div>
               
    
                <button type="submit" >Criar conta</button>
    
                </form>
    
    
                    <div className="flex gap-3 items-center justify-between">
    
                         
    
    
                         
    
                    </div>
                     
    
    
                     
    
                </div>
    
    
               
    
                
            </div>
        )


}


export default Cadastro;