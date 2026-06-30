const express = require('express');
const bibliotecaController = require('../controllers/bibliotecaController.js');
const router = express.Router();

// Página inicial
router.get('/', bibliotecaController.mostraPaginaInicial);

// Demais páginas do menu
router.get('/livros', bibliotecaController.mostraPaginaLivros);
router.get('/autores', bibliotecaController.mostraPaginaAutores);
router.get('/categorias', bibliotecaController.mostraPaginaCategorias);
router.get('/emprestimos', bibliotecaController.mostraPaginaEmprestimos);
router.get('/administracao', bibliotecaController.mostraPaginaAdministracao);

module.exports = router;