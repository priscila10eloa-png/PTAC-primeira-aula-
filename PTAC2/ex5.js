import { useState } from "react";

function App() {
    const [produtos] = useState([
        {id: 1, nome: "caneta", preco: 3.5},
        {id: 2, nome: "caderno", preco: 12.9},
        {id: 3, nome: "borracha", preco: 2.75},
        {id: 4, nome: "lapis", preco: 8},
    ]);

    return(
        <main>
            <h1>Produtos com preço menor que R$10 </h1>
            <ul>
                {produtos
                .filter((p) = p.preco <10)
                .map((p)=> (
                    <li key={p.id}>
                        {p.nome}-{" "}
                        {p.preco.toLocaleString("pt-BR",{
                            style: "currency",
                            currency: "BRL"
                        })}
                    </li>
                    
                ))
                
                    }
            </ul>
        </main>
    )
}