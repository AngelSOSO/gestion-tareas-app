const express = require('express');
const mongoose = require('mongoose');
const Tarea = require('./models/Tarea');

const app = express();
app.use(express.json());
app.use(express.static('public'));

// Conexión a MongoDB (Docker)
const MONGO_URL =
  process.env.MONGO_URL || 'mongodb://localhost:27017/gestion_tareas';

mongoose.connect(MONGO_URL)
  .then(() => console.log('Conectado a MongoDB ✅'))
  .catch(err => console.error('Error MongoDB ❌', err));


// Ruta principal
app.get('/', (req, res) => {
  res.send('API Gestión de Tareas con MongoDB ✅');
});

// ✅ Crear tarea
app.post('/tareas', async (req, res) => {
  try {
    const { titulo, fecha, prioridad } = req.body;

    const tarea = new Tarea({
      titulo,
      fecha,
      prioridad
    });

    const tareaGuardada = await tarea.save();
    res.status(201).json(tareaGuardada);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al crear tarea', error });
  }
});

// ✅ Listar tareas
app.get('/tareas', async (req, res) => {
  const tareas = await Tarea.find();
  res.json(tareas);
});

// ✅ Completar tarea
app.put('/tareas/:id', async (req, res) => {
  try {
    const tarea = await Tarea.findByIdAndUpdate(
      req.params.id,
      { completada: true },
      { new: true }
    );

    if (!tarea) {
      return res.status(404).json({ mensaje: 'Tarea no encontrada' });
    }

    res.json(tarea);
  } catch (error) {
    res.status(400).json({ mensaje: 'ID inválido' });
  }
});

// ✅ Eliminar tarea
app.delete('/tareas/:id', async (req, res) => {
  await Tarea.findByIdAndDelete(req.params.id);
  res.json({ mensaje: 'Tarea eliminada ✅' });
});

// Puerto
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});