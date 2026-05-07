// File System fs -> responsável pelo CRUD em arquivos
const fs = require("fs");

// Possibilita enexegar o caminho do json
const path = require('path');

// Caminho do json
const caminho = path.join(__dirname, "../data/categorias.json");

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

function salvar(categoria){
    let categorias = lerDados();
    const novo = {
        id: categorias.length > 0 ? 
        categorias[categorias.length - 1].id + 1:
        1,
        nome: categoria.nome
        // email: categoria.email
    };

    categorias.push(novo);
    salvarDados(categorias);
}




module.exports = {
    listar,
    salvar
};