const mongoose = require('mongoose')

const usuarioSchema = new mongoose.Schema({
  nome:     { type: String, required: true, trim: true },
  email:    { type: String, required: true, unique: true, lowercase: true },
  senha:    { type: String, required: true },
  telefone: { type: String, required: true },
  tipo:     { type: String, enum: ['tecnico', 'cliente'], default: 'cliente' },
  online:   { type: Boolean, default: false }
}, { timestamps: true })

module.exports = mongoose.model('Usuario', usuarioSchema)
