const express = require('express')
const router = express.Router()
const controller = require('../controllers/authController')
const emailController = require('../controllers/emailController')

router.post('/register', controller.register)
router.post('/login', controller.login)
router.post('/enviar-codigo', emailController.enviarCodigo)
router.post('/verificar-codigo', emailController.verificarCodigo)

module.exports = router
