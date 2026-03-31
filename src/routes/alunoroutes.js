const express = require('express');
const router = express.Router();
const alunocontrollers = require('../controllers/alunocontrollers');

router.get('/', alunocontrollers.listartodos);
router.get('/:rm', alunocontrollers.buscarporrm);
router.get('/nome/:nome', alunocontrollers.buscarpornome);
router.post('/', alunocontrollers.criar);
router.put('/:rm', alunocontrollers.atualizar);
router.delete('/:rm', alunocontrollers.deletar);

module.exports = router;