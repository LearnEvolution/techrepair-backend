const Servico = require('../models/Servico')

async function criar(req, res) {
  try {
    const { dispositivo, descricao } = req.body
    if (!dispositivo || !descricao)
      return res.status(400).json({ erro: 'Preencha todos os campos!' })

    const servico = await Servico.create({
      cliente: req.usuario.id,
      dispositivo,
      descricao
    })
    res.status(201).json({ mensagem: 'Serviço criado!', servico })
  } catch {
    res.status(500).json({ erro: 'Erro interno!' })
  }
}

async function listar(req, res) {
  try {
    const filtro = req.usuario.tipo === 'tecnico'
      ? {}
      : { cliente: req.usuario.id }

    const servicos = await Servico.find(filtro)
      .populate('cliente', 'nome email telefone')
      .populate('tecnico', 'nome email')
      .sort({ createdAt: -1 })

    res.json(servicos)
  } catch {
    res.status(500).json({ erro: 'Erro interno!' })
  }
}

async function buscar(req, res) {
  try {
    const servico = await Servico.findById(req.params.id)
      .populate('cliente', 'nome email telefone')
      .populate('tecnico', 'nome email')

    if (!servico) return res.status(404).json({ erro: 'Serviço não encontrado!' })
    res.json(servico)
  } catch {
    res.status(500).json({ erro: 'Erro interno!' })
  }
}

async function atualizar(req, res) {
  try {
    const servico = await Servico.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )
    if (!servico) return res.status(404).json({ erro: 'Serviço não encontrado!' })
    res.json({ mensagem: 'Serviço atualizado!', servico })
  } catch {
    res.status(500).json({ erro: 'Erro interno!' })
  }
}

async function deletar(req, res) {
  try {
    const servico = await Servico.findByIdAndDelete(req.params.id)
    if (!servico) return res.status(404).json({ erro: 'Serviço não encontrado!' })
    res.json({ mensagem: 'Serviço deletado!' })
  } catch {
    res.status(500).json({ erro: 'Erro interno!' })
  }
}

module.exports = { criar, listar, buscar, atualizar, deletar }
