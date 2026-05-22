const jwt = require('jsonwebtoken')

function verificarToken(req, res, next) {
  const token = req.headers['authorization']
  if (!token) return res.status(401).json({ erro: 'Token não fornecido!' })
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.usuario = decoded
    next()
  } catch {
    res.status(401).json({ erro: 'Token inválido!' })
  }
}

module.exports = verificarToken
