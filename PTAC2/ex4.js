function buscarProduto(id) {
    return new Promise((resolver) => {
        setTimeout(() =>{
          const produtos = [
    { id: 1, nome: 'Caneta', preco: 2.5 },
    { id: 2, nome: 'Caderno', preco: 25 },
    { id: 3, nome: 'Lápis', preco: 1.2 }
]   
resolver(produtos.find(u => u.id === id))
        }, 300)
    })
}
async function mostrarProduto(){
    console.log('Buscando...')
    const user = await buscarProduto(2)
    console.log('encontrado:', user)
}

mostrarProduto()