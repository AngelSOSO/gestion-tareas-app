const mongoose = require('mongoose');

const tareaSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: true
  },
  fecha: {
    type: Date,
    required: true
  },
  prioridad: {
    type: String,
    enum: ['baja', 'media', 'alta'],
    default: 'media'
  },
  completada: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model('Tarea', tareaSchema);