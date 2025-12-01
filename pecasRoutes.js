const express = require('express');
const router = express.Router();
const pecasController = require('../controllers/pecasController');

// Rotas CRUD
router.post('/', pecasController.criarPeca);
router.get('/', pecasController.listarPecas);
router.get('/estoque-baixo', pecasController.relatorioEstoqueBaixo);
router.get('/:id', pecasController.buscarPecaPorId);
router.put('/:id', pecasController.atualizarPeca);
router.delete('/:id', pecasController.deletarPeca);

module.exports = router;