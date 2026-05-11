const prompt = require("prompt-sync")()
const Livro = require('./Livro')

const livros = []

let acao = -1

while(acao == 0){
    acao = parseInt(prompt(`
        ---Biblioteca---
        1 - Cadastrar livro
        2 - Listar livros
        3 - Alterar livro
        4 - Estatísticas
        0 - Sair
        `))
}

if(acao == 0){
    console.log("Menu fechado")
}