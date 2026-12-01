import React from "react";
import axios from "axios"
import {useState} from "react"
import {router, usePage} from "@inertiajs/react";



const Home = () => {


    const [email, setEmail] = useState("")

    const [password, setPassword] = useState("")


    const {errors} = usePage().props;


    console.log(errors);


     function login(e) {

        e.preventDefault();


        const dados = {
            email,
            password
        }

        
        
        router.post("/login", dados);



    }

    


    return (
        <div className="w-screen h-screen flex justify-center items-center ">


            <div>

            <div  className="flex justify-between items-center" >
            <h1 className="text-2xl">
                Login
            </h1>

            <button className="border border-slate rounded-md"  onClick={() => router.get("/cadastro")}  >
                        Criar conta
                     </button>

            </div>

            <form type="submit" onSubmit={login} className="flex flex-col gap-3">
            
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
           

            <button type="submit" >Entrar</button>

            </form>


                <div className="flex gap-3 items-center justify-between">

                     {errors.email && <span className="text-lg" >{errors.email}</span> }


                     

                </div>
                 


                 

            </div>


           

            
        </div>
    )

}


export default Home;