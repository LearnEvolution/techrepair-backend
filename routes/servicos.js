const express = require('express')
const router = express.Router()
const controller = require('../controllers/servicoController')
const verificarToken = require('../middleware/verificarToken')

router.post('/', verificarToken, controller.criar)
router.get('/', verificarToken, controller.listar)
router.get('/:id', verificarToken, controller.buscar)
router.put('/:id', verificarToken, controller.atualizar)
router.delete('/:id', verificarToken, controller.deletar)

module.exports = router
