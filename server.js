require('dotenv').config()
const express = require('express')
const cors = require('cors')
const conectar = require('./db')

const app = express()

app.use(cors({ origin: process.env.FRONTEND_URL || '*', credentials: true }))
app.use(express.json())

app.use('/auth', require('./routes/auth'))
app.use('/servicos', require('./routes/servicos'))

app.get('/', (req, res) => {
  res.json({
    mensagem: '🔧 TechRepair API funcionando!',
    autor: 'Cleber Almeida',
    rotas: {
      register:        'POST /auth/register',
      login:           'POST /auth/login',
      enviarCodigo:    'POST /auth/enviar-codigo',
      verificarCodigo: 'POST /auth/verificar-codigo',
      criarServico:    'POST /servicos',
      listarServicos:  'GET /servicos',
      buscarServico:   'GET /servicos/:id',
      atualizarServico:'PUT /servicos/:id',
      deletarServico:  'DELETE /servicos/:id'
    }
  })
})

const PORT = process.env.PORT || 3000
conectar().then(() => {
  app.listen(PORT, () => console.log(`🔧 TechRepair rodando na porta ${PORT}!`))
})
