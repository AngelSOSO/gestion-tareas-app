const form = document.getElementById('form-tarea');
const lista = document.getElementById('lista-tareas');

const inputTitulo = document.getElementById('titulo');
const inputFecha = document.getElementById('fecha');
const selectPrioridad = document.getElementById('prioridad');

const API = '/tareas';
let vistaActual = 'hoy';

function hoyISO() {
  return new Date().toISOString().split('T')[0];
}

function esMismaSemana(fecha) {
  const hoy = new Date();
  const f = new Date(fecha);
  const inicioSemana = new Date(hoy.setDate(hoy.getDate() - hoy.getDay()));
  const finSemana = new Date(inicioSemana);
  finSemana.setDate(finSemana.getDate() + 6);
  return f >= inicioSemana && f <= finSemana;
}

function cambiarVista(vista) {
  vistaActual = vista;
  cargarTareas();
}

async function cargarTareas() {
  const res = await fetch(API);
  const tareas = await res.json();

  lista.innerHTML = '';

  tareas.forEach(t => {
    const fecha = t.fecha.split('T')[0];

    if (
      (vistaActual === 'hoy' && fecha === hoyISO()) ||
      (vistaActual === 'semana' && esMismaSemana(t.fecha)) ||
      (vistaActual === 'mes')
    ) {
      const li = document.createElement('li');
      li.innerHTML = `
        <span>
          ${t.titulo}
          <small class="prioridad ${t.prioridad}">
            ${t.prioridad}
          </small>
          <br>
          <small>${fecha}</small>
        </span>
        <button onclick="eliminar('${t._id}')">X</button>
      `;
      lista.appendChild(li);
    }
  });
}

form.addEventListener('submit', async e => {
  e.preventDefault();

  await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      titulo: inputTitulo.value,
      fecha: inputFecha.value,
      prioridad: selectPrioridad.value
    })
  });

  form.reset();
  cargarTareas();
});

async function eliminar(id) {
  await fetch(`${API}/${id}`, { method: 'DELETE' });
  cargarTareas();
}

cargarTareas();
