//const Model = require('../models/bibliotecaModel.js')

// Página Inicial
const mostraPaginaInicial = (req, res) => {

    console.log('bibliotecaController.js', 'mostraPaginaInicial()');

    const dados = {
        titulo: 'Página Inicial'
    };

    res.render('index', { dados });
};

// Página Livros
const mostraPaginaLivros = (req, res) => {

    const dados = {
        titulo: 'Livros'
    };

    res.render('livros', { dados });
};

// Página Autores
const mostraPaginaAutores = (req, res) => {

    const dados = {
        titulo: 'Autores'
    };

    res.render('autores', { dados });
};

// Página Categorias
const mostraPaginaCategorias = (req, res) => {

    const dados = {
        titulo: 'Categorias'
    };

    res.render('categorias', { dados });
};

// Página Empréstimos
const mostraPaginaEmprestimos = (req, res) => {

    const dados = {
        titulo: 'Empréstimos'
    };

    res.render('emprestimos', { dados });
};

// Página Administração
const mostraPaginaAdministracao = (req, res) => {

    const dados = {
        titulo: 'Administração'
    };

    res.render('administracao', { dados });
};

module.exports = {
    mostraPaginaInicial,
    mostraPaginaLivros,
    mostraPaginaAutores,
    mostraPaginaCategorias,
    mostraPaginaEmprestimos,
    mostraPaginaAdministracao
};