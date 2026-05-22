const mongoose = require('mongoose')

const servicoSchema = new mongoose.Schema({
  cliente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario',
    required: true
  },
  tecnico: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario'
  },
  dispositivo: {
    type: String,
    enum: ['notebook', 'pc', 'videogame', 'outro'],
    required: true
  },
  descricao:   { type: String, required: true },
  status: {
    type: String,
    enum: ['aguardando', 'em_andamento', 'concluido', 'cancelado'],
    default: 'aguardando'
  },
  orcamento:   { type: Number, default: 0 },
  observacoes: { type: String, default: '' }
}, { timestamps: true })

module.exports = mongoose.model('Servico', servicoSchema)
