// File System fs -> responsável pelo CRUD em arquivos
const fs = require("fs");

// Possibilita enexegar o caminho do json
const path = require('path');

// Caminho do json
const caminho = path.join(__dirname, "../data/clientes.json");

function lerDados(){
    const dados = fs.readFileSync(caminho);
    return JSON.parse(dados);
}

function listar(){
    return lerDados();
}

function salvarDados(dados){
    fs .writeFileSync(
        caminho,
        JSON.stringify(dados, null, 2)
    );
}

function salvar(cliente){
    let clientes = lerDados();
    const novo = {
        id: clientes.length > 0 ? 
        clientes[clientes.length - 1].id + 1:
        1,
        nome: cliente.nome,
        email: cliente.email
    };

    clientes.push(novo);
    salvarDados(clientes);
}




module.exports = {
    listar,
    salvar
};