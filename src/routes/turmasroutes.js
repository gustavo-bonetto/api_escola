const express = require('express');
const router = express.Router();
const turmascontrollers = require('../controllers/turmascontrollers');

router.get('/', turmascontrollers.listartodos);
router.get('/:id', turmascontrollers.buscarporid);
router.post('/', turmascontrollers.criar);
router.put('/:id', turmascontrollers.atualizar);
router.delete('/:id', turmascontrollers.deletar);

module.exports = router;