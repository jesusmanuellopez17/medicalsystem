/* MedInventory v2 · comportamiento de la página */
/* ---- Inventario de demostración ---- */
const productos=[
  {n:"Monitor de signos vitales",min:5,s:{matriz:24,saucos:3,centro:9}},
  {n:"Oxímetro de pulso",min:15,s:{matriz:60,saucos:18,centro:6}},
  {n:"Baumanómetro digital",min:8,s:{matriz:30,saucos:11,centro:0}},
  {n:"Nebulizador",min:6,s:{matriz:16,saucos:2,centro:8}},
  {n:"Silla de ruedas",min:3,s:{matriz:12,saucos:4,centro:5}},
  {n:"Termómetro infrarrojo",min:20,s:{matriz:80,saucos:25,centro:12}}
];
let loc="matriz";
const filas=document.getElementById("filas"),aviso=document.getElementById("aviso"),q=document.getElementById("q");

function estado(p,c){
  if(c===0)return["agotado","Agotado"];
  if(c<=p.min)return["bajo","Stock bajo"];
  return["ok","Disponible"];
}
function pintar(){
  const t=q.value.trim().toLowerCase();
  filas.innerHTML="";
  productos.filter(p=>p.n.toLowerCase().includes(t)).forEach(p=>{
    const c=p.s[loc],[cl,tx]=estado(p,c);
    const pct=Math.min(100,Math.round(c/(p.min*4)*100));
    const color=cl==="ok"?"var(--ok)":cl==="bajo"?"var(--ambar)":"var(--rojo)";
    const puede=loc!=="matriz"&&cl!=="ok";
    const tr=document.createElement("tr");
    tr.innerHTML=`<td>${p.n}</td>
      <td><strong>${c}</strong><div class="barra"><span style="width:${pct}%;background:${color}"></span></div></td>
      <td><span class="est ${cl}">${tx}</span></td>
      <td>${puede?`<button class="pedir" ${p.s.matriz<=p.min?"disabled":""}>Pedir a matriz</button>`:""}</td>`;
    const b=tr.querySelector(".pedir");
    if(b)b.onclick=()=>traspasar(p);
    filas.appendChild(tr);
  });
  if(!filas.children.length)filas.innerHTML='<tr><td colspan="4">No hay productos con ese nombre.</td></tr>';
}
function traspasar(p){
  const cant=Math.min(p.min*2,p.s.matriz-p.min);
  if(cant<=0){aviso.textContent="La matriz no tiene existencia suficiente para este traspaso.";return}
  p.s.matriz-=cant;p.s[loc]+=cant;
  const dest=loc==="saucos"?"Sucursal Saucos":"Sucursal Centro";
  aviso.textContent=`Traspaso registrado: ${cant} × ${p.n} de Matriz a ${dest}.`;
  pintar();
}
document.getElementById("tabs").addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  loc=b.dataset.loc;
  document.querySelectorAll("#tabs button").forEach(x=>x.setAttribute("aria-selected",x===b));
  pintar();
});
q.addEventListener("input",pintar);
pintar();

/* ---- Funciones ---- */
const funciones=[
  {t:"Catálogo de productos",d:"Un registro único de cada equipo y artículo médico que vendes.",l:["Nombre, categoría y precio","Nivel mínimo por producto","Búsqueda rápida por nombre"]},
  {t:"Existencias por ubicación",d:"Consulta cuánto hay de cada producto en la matriz y en cada sucursal, sin llamadas ni hojas aparte.",l:["Vista por ubicación","Indicador de disponible, bajo o agotado","Actualización al instante"]},
  {t:"Traspasos entre sucursales",d:"Mueve mercancía de la matriz a una sucursal y el sistema ajusta ambas existencias.",l:["Solicitud y autorización","Cantidad validada contra la existencia","Historial con fecha y responsable"]},
  {t:"Alertas y reportes",d:"Detecta los productos próximos a agotarse y revisa los movimientos de cualquier periodo.",l:["Alerta al llegar al mínimo","Reporte de movimientos","Resumen de inventario por sucursal"]}
];
const det=document.getElementById("funcDetalle");
function funcion(i){
  const f=funciones[i];
  det.innerHTML=`<h3>${f.t}</h3><p>${f.d}</p><ul>${f.l.map(x=>`<li>${x}</li>`).join("")}</ul>`;
}
document.getElementById("funcLista").addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  document.querySelectorAll("#funcLista button").forEach(x=>x.setAttribute("aria-selected",x===b));
  funcion(+b.dataset.i);
});
funcion(0);

/* ---- Menú móvil ---- */
const mb=document.getElementById("menuBtn"),mn=document.getElementById("menu");
mb.onclick=()=>{const a=mn.classList.toggle("abierto");mb.setAttribute("aria-expanded",a)};
mn.addEventListener("click",e=>{if(e.target.tagName==="A"){mn.classList.remove("abierto");mb.setAttribute("aria-expanded","false")}});

/* ---- Promoción ---- */
document.getElementById("promoCerrar").onclick=()=>document.getElementById("promoBar").remove();

const pv=document.querySelectorAll(".pv"),tM=document.getElementById("tMes"),tA=document.getElementById("tAnio");
function periodo(anual){
  pv.forEach(e=>e.textContent=anual?e.dataset.a:e.dataset.m);
  tM.setAttribute("aria-pressed",!anual);tA.setAttribute("aria-pressed",anual);
}
tM.onclick=()=>periodo(false);tA.onclick=()=>periodo(true);

document.getElementById("copiar").onclick=async e=>{
  const b=e.target;
  try{await navigator.clipboard.writeText("LANZA20");b.textContent="¡Copiado!"}
  catch(err){b.textContent="Código: LANZA20"}
  setTimeout(()=>b.textContent="Copiar código",2000);
};

const fin=new Date("2026-12-31T23:59:59-06:00").getTime();
function cuenta(){
  let d=fin-Date.now();
  if(d<=0){document.getElementById("cuentaTit").textContent="La oferta de lanzamiento ha finalizado";d=0;}
  const v=[Math.floor(d/864e5),Math.floor(d/36e5)%24,Math.floor(d/6e4)%60,Math.floor(d/1e3)%60];
  ["cd","ch","cm","cs"].forEach((id,i)=>document.getElementById(id).textContent=v[i]);
}
cuenta();setInterval(cuenta,1000);

document.querySelectorAll("[data-plan]").forEach(a=>a.addEventListener("click",()=>{
  const m=document.getElementById("msg");
  if(!m.value.trim())m.value="Me interesa el plan "+a.dataset.plan+".";
}));

/* ---- Formulario ---- */
document.getElementById("form").addEventListener("submit",e=>{
  e.preventDefault();
  const n=document.getElementById("nombre"),c=document.getElementById("correo");
  const en=document.getElementById("e-nombre"),ec=document.getElementById("e-correo");
  en.textContent=n.value.trim().length<3?"Escribe tu nombre completo.":"";
  ec.textContent=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.value)?"":"Escribe un correo válido, por ejemplo nombre@empresa.com.";
  if(en.textContent||ec.textContent)return;
  document.getElementById("ok").innerHTML=`<p class="exito">Solicitud enviada. Gracias, ${n.value.trim().split(" ")[0]}; te contactaremos pronto.</p>`;
  e.target.reset();
});

/* ---- Efectos visuales ---- */
document.documentElement.classList.add("js");
const rv=document.querySelectorAll(".titulo,.sub,.caja,.pasos li,.rol,.plan,.testi figure,details,.oferta,.func,.cta-final .wrap");
rv.forEach(e=>{e.classList.add("rv");e.style.transitionDelay=Math.min([...e.parentElement.children].indexOf(e),5)*90+"ms"});
if("IntersectionObserver" in window){
  const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.12});
  rv.forEach(e=>io.observe(e));
}else rv.forEach(e=>e.classList.add("in"));

const hd=document.querySelector("header"),prog=document.getElementById("prog"),up=document.getElementById("up");
addEventListener("scroll",()=>{
  const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
  prog.style.width=(h>0?y/h*100:0)+"%";
  hd.classList.toggle("scrolled",y>10);
  up.classList.toggle("ver",y>700);
},{passive:true});
up.onclick=()=>scrollTo({top:0,behavior:"smooth"});

const enl=[...document.querySelectorAll("#menu a[href^='#']:not(.btn)")];
if("IntersectionObserver" in window){
  const so=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)enl.forEach(a=>a.classList.toggle("act",a.getAttribute("href")==="#"+x.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
  enl.forEach(a=>{const t=document.querySelector(a.getAttribute("href"));if(t)so.observe(t)});
}
