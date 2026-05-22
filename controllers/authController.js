const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const Usuario = require('../models/Usuario')

async function register(req, res) {
  try {
    const { nome, email, senha, telefone, tipo } = req.body

    if (!nome || !email || !senha || !telefone)
      return res.status(400).json({ erro: 'Preencha todos os campos!' })

    const jaExiste = await Usuario.findOne({ email })
    if (jaExiste)
      return res.status(400).json({ erro: 'Email já cadastrado!' })

    const senhaCriptografada = await bcrypt.hash(senha, 10)
    await Usuario.create({ nome, email, senha: senhaCriptografada, telefone, tipo })
    res.status(201).json({ mensagem: 'Usuário cadastrado com sucesso!' })
  } catch {
    res.status(500).json({ erro: 'Erro interno!' })
  }
}

async function login(req, res) {
  try {
    const { email, senha } = req.body
    const usuario = await Usuario.findOne({ email })
    if (!usuario || !(await bcrypt.compare(senha, usuario.senha)))
      return res.status(400).json({ erro: 'Email ou senha incorretos!' })

    const token = jwt.sign(
      { id: usuario._id, nome: usuario.nome, email: usuario.email, tipo: usuario.tipo },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    )

    res.json({
      mensagem: 'Login realizado!',
      token,
      usuario: { id: usuario._id, nome: usuario.nome, email: usuario.email, tipo: usuario.tipo }
    })
  } catch {
    res.status(500).json({ erro: 'Erro interno!' })
  }
}

module.exports = { register, login }
