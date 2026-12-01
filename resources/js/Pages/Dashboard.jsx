import React, {useState, useEffect} from "react";
import {router} from "@inertiajs/react";
import {Avatar,AvatarImage,AvatarFallback} from "../components/ui/avatar"
import {ArrowLeft} from "lucide-react"
import {Dialog,DialogTrigger, DialogContent, DialogHeader, DialogDescription, DialogTitle} from "../components/ui/dialog"
import {Input} from  "../components/ui/input"


const Dashboard = ({user, transacoes}) => {



    const [name, setName] = useState("");

    const [typeSelected, setTypeSelected] = useState("outcome");

    const [value, setValue] = useState("");

    const [nameEdita, setNameEdita] = useState("");

    const [typeSelectedEdita, setTypeSelectedEdita] = useState("outcome");

    const [valueEdita, setValueEdita] = useState("");

    const [open, setOpen] = useState(false);

    const [openEditar, setOpenEditar] = useState(false);

    const [transacoesState, setTransacoes] = useState(transacoes);

    const [transacaoSelecionada, setTransacaoSelecionada] = useState({});



    console.log(transacoes);


    function sair() {

        router.post("/sair");

    }


    console.log(user);


    function salvarTransacao(e) {

        e.preventDefault();


        const dadosTransacao = {
            name, typeSelected, value
        }



        const dadosEnviados = router.post("/criar", dadosTransacao);

        setOpen(false);

    }


    function apagar(id) {

        console.log(id);
          
        router.delete("/apagar", {
    data: {
        id: id
    }
});


    }


    function editarTransacao(e) {

        e.preventDefault();

        const transacaoId = transacaoSelecionada?.id

        const dadosEdita = {

            transacaoId, nameEdita,valueEdita,typeSelectedEdita

        }


        router.put("/editar", dadosEdita);

        setOpenEditar(false);


    }


    useEffect(() => {


        setTransacoes(transacoes);

    }, [transacoes])

    


    return (
        <div className=" h-full p-4">
            

            <header className="flex max-w-7xl mx-auto justify-between items-center">

                <div className="flex gap-24 items-center">

                    

                <div className="flex gap-2 flex-col">
                   <h1 className="text-2xl">
                    Transações
                   </h1>
                   <span className="text-slate-600">
                    Visão geral das finanças
                   </span>
                </div>
                    
                </div>
                


                <div className="flex gap-6  items-center">
                   <Avatar>
                    <AvatarImage src="https://github.com/gustavocanepa10.png" />
                    <AvatarFallback>{user.name}</AvatarFallback>
                    </Avatar>

                    <div className="flex flex-col">
                         <span>
                        {user.name}
                    </span>

                    <p className="text-xs text-slate-600">
                        {user.email}
                    </p>
                    </div>

                    <button onClick={() => sair()} className="flex border border-slate-400 rounded-lg cursor-pointer p-2 gap-1">
                       <ArrowLeft/>  
                       <span>Sair</span>
                    </button>
                   
                </div>
            </header>



            
            <section className="flex mt-12 justify-between  items-center max-w-7xl mx-auto">



            


            <div>

            </div>



            <div>

               
           <Dialog open={open} onOpenChange={setOpen}>
    <DialogTrigger asChild>
        <button  className="bg-indigo-700 rounded-lg p-2 text-white cursor-pointer hover:scale-105">
            Nova transação
        </button>
    </DialogTrigger>

    <DialogContent>
        <DialogHeader>
            <DialogTitle>Nova transação</DialogTitle>
            <DialogDescription>
                Adicione uma nova receita ou despesa.
            </DialogDescription>
        </DialogHeader>

        <form  onSubmit={salvarTransacao} className="flex  flex-col gap-4 ">

            <div>
                <label htmlFor="name">Descrição:</label>
                <Input value={name} onChange={(e) => setName(e.target.value) }  id="name" name="name"  placeholder="Digite a descrição da transação" required  />
                
            </div>
            
            <div className="ml-1">
                 <select  value={typeSelected} onChange={(e) => setTypeSelected(e.target.value)} >

                <option value="income">Recebido</option>
                <option value="outcome">Despesa</option>
                    

                </select>  

            </div>


            <div>
                 <label htmlFor="value">Valor:</label>
                <Input value={value} onChange={(e) => setValue(e.target.value) }  id="value" name="value"  placeholder="Digite o valor da transação" required  />
                
            </div>

            <button type="submit">
                Salvar
            </button>
             

        </form>

    </DialogContent>
</Dialog>



<Dialog open={openEditar} onOpenChange={setOpenEditar}>
   

    <DialogContent>
        <DialogHeader>
            <DialogTitle>Editar transação</DialogTitle>
           
        </DialogHeader>

        <form  onSubmit={editarTransacao} className="flex  flex-col gap-4 ">

            <div>
                <label htmlFor="name">Descrição:</label>
                <Input value={nameEdita} onChange={(e) => setNameEdita(e.target.value) }  id="name" name="name"  placeholder="Digite a descrição da transação" required  />
                
            </div>
            
            <div className="ml-1">
                 <select  value={typeSelectedEdita} onChange={(e) => setTypeSelectedEdita(e.target.value)} >

                <option value="income">Recebido</option>
                <option value="outcome">Despesa</option>
                    

                </select>  

            </div>


            <div>
                 <label htmlFor="value">Valor:</label>
                <Input value={valueEdita} onChange={(e) => setValueEdita(e.target.value) }  id="value" name="value"  placeholder="Digite o valor da transação" required  />
                
            </div>

            <button type="submit">
                Salvar
            </button>
             

        </form>

    </DialogContent>
</Dialog>
            


            </div>







            </section>



            <section className="mt-12 max-w-7xl mx-auto">
                <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200">

    <table className="w-full text-sm text-left">

        <thead className="bg-slate-100 text-slate-600">
            <tr>
                <th className="px-6 py-4">Descrição</th>
                <th className="px-6 py-4">Categoria</th>
                <th className="px-6 py-4">Data</th>
                <th className="px-6 py-4">Tipo</th>
                <th className="px-6 py-4">Valor</th>
                <th className="px-6 py-4"></th>

            </tr>
        </thead>

        <tbody>
            {transacoesState.map((transacao) => (
                <tr
                    key={transacao.id}
                    className="border-t border-slate-200 hover:bg-slate-50"
                >
                    <td className="px-6 py-4 font-medium">
                        {transacao.description}
                    </td>

                    <td className="px-6 py-4">
                        {transacao.category?.name ?? "Sem categoria"}
                    </td>

                    <td className="px-6 py-4">
                        {transacao.data}
                    </td>

                    <td className="px-6 py-4">
                        <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                            transacao.type === "income"
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                        }`}>
                            {transacao.type === "income" ? "Receita" : "Despesa"}
                        </span>
                    </td>

                    <td className={`px-6 py-4 font-semibold ${
                        transacao.type === "income"
                            ? "text-green-600"
                            : "text-red-600"
                    }`}>
                        {transacao.type === "income" ? "+" : "-"} R$ {Number(transacao.amount).toFixed(2).replace(".", ",")}
                    </td>

                    <td>
                        <div className="flex gap-3">

                            <button  onClick={() => apagar(transacao.id)  } className="bg-red-500 p-2 rounded-lg text-white cursor-pointer hover:scale-105">
                        Apagar
                    </button>

                    <button  onClick={ () => {
                        setOpenEditar(true)
                        setTransacaoSelecionada(transacao);

                    } } className="bg-slate-500 p-2 rounded-lg text-white cursor-pointer hover:scale-105">
                        Editar
                    </button>

                        </div>
                         
                    </td>

                   
                </tr>
            ))}
        </tbody>

    </table>

</div>
            </section>

            
          
            

        
        </div>
    )

}


export default Dashboard;