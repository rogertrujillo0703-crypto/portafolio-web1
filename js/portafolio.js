// ===== Portafolio Web I - interactividad (DOM) =====
// 1) Barra de progreso al hacer scroll
const barra=document.getElementById('progreso');
addEventListener('scroll',()=>{const h=document.documentElement;barra.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';});
// 2) Aparicion de elementos al hacer scroll (IntersectionObserver + classList)
const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll('.revelar').forEach((el,i)=>{el.style.transitionDelay=(i%3)*0.08+'s';obs.observe(el);});
// 3) Texto que se escribe solo
const esc=document.querySelector('.escribe');
if(esc){const pal=JSON.parse(esc.dataset.palabras);let p=0,c=0,borra=false;
 (function tick(){const w=pal[p];c+=borra?-1:1;esc.textContent=w.slice(0,c);let t=borra?40:90;
  if(!borra&&c===w.length){borra=true;t=1500}else if(borra&&c===0){borra=false;p=(p+1)%pal.length;t=300}
  setTimeout(tick,t)})();}
// 4) Contadores animados
document.querySelectorAll('[data-contar]').forEach(el=>{const fin=+el.dataset.contar;let n=0;
 const o=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;o.disconnect();
  const id=setInterval(()=>{n++;el.textContent=n;if(n>=fin)clearInterval(id)},Math.max(20,900/fin));});o.observe(el);});
// 5) Tarjetas que se inclinan con el mouse (efecto 3D)
if(matchMedia('(hover:hover)').matches){document.querySelectorAll('.card-act,.card-est').forEach(c=>{
 c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  c.style.transform=`perspective(900px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-4px)`;});
 c.addEventListener('mouseleave',()=>c.style.transform='');});}
// 6) Filtro por unidad
const botones=document.querySelectorAll('.filtros .btn');const contador=document.getElementById('contador');
botones.forEach(b=>b.addEventListener('click',()=>{botones.forEach(x=>x.classList.remove('active'));b.classList.add('active');
 const u=b.dataset.filtro;let n=0;
 document.querySelectorAll('[data-unidad]').forEach(t=>{const ver=u==='todas'||t.dataset.unidad===u;t.classList.toggle('d-none',!ver);if(ver&&t.classList.contains('col'))n++;});
 if(contador)contador.textContent=n;}));
// 7) Año actual
const anio=document.getElementById('anio');if(anio)anio.textContent=new Date().getFullYear();
