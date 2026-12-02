// Filtro de actividades por unidad (DOM: querySelectorAll, classList, dataset)
const botones=document.querySelectorAll('.filtros .btn');
const tarjetas=document.querySelectorAll('[data-unidad]');
const contador=document.getElementById('contador');
botones.forEach(b=>b.addEventListener('click',()=>{
  botones.forEach(x=>x.classList.remove('active'));
  b.classList.add('active');
  const u=b.dataset.filtro; let n=0;
  tarjetas.forEach(t=>{const ver=u==='todas'||t.dataset.unidad===u;t.classList.toggle('d-none',!ver);if(ver&&t.classList.contains('col'))n++;});
  if(contador) contador.textContent=n;
}));
const anio=document.getElementById('anio'); if(anio) anio.textContent=new Date().getFullYear();
