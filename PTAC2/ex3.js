 const produtos = [
    { id: 1, nome: 'Caneta', preco: 2.5 },
    { id: 2, nome: 'Caderno', preco: 25 },
    { id: 3, nome: 'Lápis', preco: 1.2 }
]

const nomes = produtos
.filter(u => u. preco <= 5)
.map(u => u.nome)

console.log(nomes)