const $ = id => document.getElementById(id);

// INDEX: cambiar contenido (textContent, innerHTML) y estilos (style)
if ($('btnRol')) {
  const roles = ['Analista de Ciberseguridad', 'Pentester', 'Especialista en Respuesta a Incidentes']; let i = 0;
  $('btnRol').addEventListener('click', () => { i = (i + 1) % roles.length; $('rol').textContent = roles[i]; $('resumen').innerHTML = 'Especialidad activa: <strong>' + roles[i] + '</strong>'; });
  const col = ['#c04468', '#b08d57', '#3f9c86']; let c = 0;
  $('btnAcento').addEventListener('click', () => { c = (c + 1) % col.length; $('nombre').style.color = col[c]; document.querySelector('.foto').style.borderColor = col[c]; });
}

// PERFIL: agregar, quitar y alternar clases (classList)
if ($('insignias')) {
  const b = document.querySelectorAll('#insignias .badge');
  $('btnAdd').addEventListener('click', () => b.forEach(x => x.classList.add('resaltado')));
  $('btnRem').addEventListener('click', () => b.forEach(x => x.classList.remove('resaltado')));
  $('btnTog').addEventListener('click', () => b.forEach(x => x.classList.toggle('resaltado')));
}

// EXPERIENCIA: tres formas de escuchar eventos
if ($('salida')) {
  window.eventoInline = () => { $('salida').textContent = 'Forma 1: atributo onclick escrito en el HTML.'; };
  $('btnProp').onclick = () => { $('salida').textContent = 'Forma 2: propiedad onclick asignada desde JavaScript.'; };
  $('btnListener').addEventListener('click', () => { $('salida').textContent = 'Forma 3: addEventListener().'; });
}

// FORMACION: crear, insertar y eliminar elementos
if ($('formCurso')) {
  const lista = $('listaCursos');
  const quitar = b => b.addEventListener('click', () => b.parentElement.remove());
  lista.querySelectorAll('.quitar').forEach(quitar);
  $('formCurso').addEventListener('submit', e => {
    e.preventDefault(); const t = $('nuevoCurso').value.trim(); if (!t) return;
    const li = document.createElement('li'); li.className = 'list-group-item d-flex justify-content-between'; li.textContent = t;
    const x = document.createElement('button'); x.className = 'btn btn-sm btn-vino quitar'; x.textContent = 'Eliminar'; quitar(x); li.appendChild(x);
    lista.insertBefore(li, lista.firstChild); $('nuevoCurso').value = '';
  });
}

// PROYECTOS: consultar y modificar atributos (getAttribute, setAttribute)
document.querySelectorAll('.btn-detalle').forEach(b => b.addEventListener('click', () => {
  const card = b.closest('.card'), d = $('detalle');
  d.textContent = card.querySelector('h2').textContent + '. Tecnologías: ' + card.getAttribute('data-tecnologias') + '. Año: ' + card.getAttribute('data-anio') + '.';
  d.classList.remove('d-none');
  card.querySelector('img').setAttribute('title', 'Proyecto consultado');
  b.setAttribute('aria-pressed', 'true'); b.textContent = 'Consultado';
}));

// REFERENCIAS: mostrar u ocultar contenido con classList.toggle
if ($('btnContacto')) $('btnContacto').addEventListener('click', () => {
  document.querySelectorAll('.contacto').forEach(p => p.classList.toggle('d-none'));
});

// GENERAL: marcar imágenes que no cargaron
document.querySelectorAll('img').forEach(i => {
  const f = () => i.classList.add('img-faltante');
  i.addEventListener('error', f); if (i.complete && !i.naturalWidth) f();
});
