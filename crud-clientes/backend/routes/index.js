const express = require('express');
const router = express.Router();
const ClienteController = require('../controllers/ClienteController');
const { validateCreateCliente, validateUpdateCliente } = require('../middlewares/validation');

// Rotas do CRUD de Clientes
router.get('/clientes', ClienteController.index);
router.get('/clientes/:id', ClienteController.show);
router.post('/clientes', validateCreateCliente, ClienteController.store);
router.put('/clientes/:id', validateUpdateCliente, ClienteController.update);
router.delete('/clientes/:id', ClienteController.destroy);

module.exports = router;
