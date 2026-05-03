const express = require('express');
const app = express();

// Permite recibir JSON
app.use(express.json());

// Datos de ejemplo
let tareas = [
  { id: 1, titulo: 'Estudiar', completado: false },
  { id: 2, titulo: 'Practicar Node', completado: true }
];

// Ruta principal
app.get('/', (req, res) => {
  res.send('API funcionando 🚀');
});

// Obtener todas las tareas
app.get('/api/tareas', (req, res) => {
  res.json(tareas);
});

// Crear tarea
app.post('/api/tareas', (req, res) => {
  const nueva = {
    id: tareas.length + 1,
    titulo: req.body.titulo,
    completado: false
  };

  tareas.push(nueva);
  res.status(201).json(nueva);
});

// Actualizar estado
app.put('/api/tareas/:id', (req, res) => {
  const tarea = tareas.find(t => t.id == req.params.id);

  if (!tarea) {
    return res.status(404).json({ error: 'No encontrada' });
  }

  tarea.completado = req.body.completado;
  res.json(tarea);
});

// Eliminar
app.delete('/api/tareas/:id', (req, res) => {
  tareas = tareas.filter(t => t.id != req.params.id);
  res.sendStatus(204);
});

// Levantar servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});