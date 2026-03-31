const express = require('express');
const router = express.Router();
const cursocontrollers = require('../controllers/cursocontrollers');

router.get('/', cursocontrollers.listartodos);
router.get('/:id', cursocontrollers.buscarporid);
router.post('/', cursocontrollers.criar);
router.put('/:id', cursocontrollers.atualizar);
router.delete('/:id', cursocontrollers.deletar);

module.exports = router;