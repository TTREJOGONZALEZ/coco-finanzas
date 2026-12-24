const CLAVE = 'coco-finanzas-v1';
const CLAVE_ANTES = 'coco-finanzas-antes-v5';
const CATEGORIAS_GASTO = {
  Comida: '#a3e635', Transporte: '#7dd3fc', Salidas: '#fdba74', Suscripciones: '#c4b5fd', Escuela: '#fde047',
  Compras: '#f9a8d4', Salud: '#5eead4', Préstamos: '#93c5fd', Otros: '#d1d5db',
};
const CATEGORIAS_INGRESO = ['Trabajo', 'Familia', 'Ventas', 'Préstamos', 'Otro'];
const METODOS = { efectivo: 'Efectivo', debito: 'Débito' };
const COLORES = ['morado', 'azul', 'naranja', 'verde', 'rosa', 'negro'];
const BANCOS = {
  Nu: 'morado', BBVA: 'azul', Santander: 'rosa', Banorte: 'naranja', Banamex: 'azul', HSBC: 'negro', Scotiabank: 'rosa',
  'Mercado Pago': 'azul', Hey: 'negro', 'Banco Azteca': 'verde', BanCoppel: 'azul', Klar: 'negro', Stori: 'verde', 'American Express': 'azul', Liverpool: 'rosa', Otro: 'azul',
};
const COLOR_BARRA = { disponible: '#a3e635', actual: '#3b82f6', meses: '#f98a2b' };
const CLAVE_CERO = 'coco-finanzas-antes-de-cero';
const PESTANAS = { inicio: 0, tarjetas: 1, prestamos: 3, ahorro: 4 };
const BLOQUE = 70;
const CLASES = { banco: 'Banco', app: 'App o tienda', persona: 'Persona' };
const FILTROS = { todos: 'Todos', gasto: 'Gastos', ingreso: 'Ingresos', pagoTarjeta: 'Pagos de tarjeta', prestamos: 'Préstamos' };
const ICONOS = {
  ahorro: '<rect x="3" y="3" width="7.5" height="7.5" rx="1.8"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.8"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.8"/><path d="m14 14 6.5 6.5M20.5 14 14 20.5"/>',
  sonido: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',
  mudo: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/>',
  persona: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14.2a6.5 6.5 0 0 1 3.5 5.8"/>',
  banco: '<path d="M3 21h18M4 10h16M12 3 3.5 8h17zM6 10v8M10 10v8M14 10v8M18 10v8"/>',
  app: '<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M11 18h2"/>',
  listo: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  inicio: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  tarjeta: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/>',
  barras: '<path d="M5 20v-7M12 20V4M19 20v-11"/>',
  historial: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  mas: '<path d="M12 5v14M5 12h14"/>',
  ajustes: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  pago: '<path d="M20 12a8 8 0 1 1-2.34-5.66M20 4v4h-4"/>',
  efectivo: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',
  Comida: '<path d="M7 3v6a2.5 2.5 0 0 0 5 0V3M9.5 3v18M18 21V3c-2.5 1.5-3 5-3 9h3"/>',
  Transporte: '<rect x="4" y="4" width="16" height="13" rx="2.5"/><path d="M4 11h16M7 17v3M17 17v3M8 14h.01M16 14h.01"/>',
  Salidas: '<path d="M5 4h14l-7 8zM12 12v8M8 20h8"/>',
  Suscripciones: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>',
  Escuela: '<path d="m2 9 10-5 10 5-10 5zM6 11.5V16c3 3 9 3 12 0v-4.5"/>',
  Compras: '<path d="M5 8h14l1 13H4zM8.5 10V7a3.5 3.5 0 0 1 7 0v3"/>',
  Salud: '<path d="M12 20S3.5 15 3.5 9A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8.5 2c0 6-8.5 11-8.5 11z"/>',
  Préstamos: '<path d="M4 8h15l-4-4M20 16H5l4 4"/>',
  Trabajo: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V4h6v3M3 13h18"/>',
  Familia: '<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9.5" r="2.5"/><path d="M2.5 20a5.5 5.5 0 0 1 11 0M15.5 15a4.5 4.5 0 0 1 6 5"/>',
  Ventas: '<path d="M3 4h8l10 10-7 7L3 11zM7.5 8.5h.01"/>',
  Otros: '<path d="M5 12h.01M12 12h.01M19 12h.01"/>',
};
ICONOS.Otro = ICONOS.Otros;

const $ = (id) => document.getElementById(id);
const ico = (n) => `<svg class="svg-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONOS[n] || ICONOS.Otros}</svg>`;
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const dinero = (n) => (casiCero(n) ? 0 : n).toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });
const plural = (n, s, p = s + 's') => `${n} ${n === 1 ? s : p}`;
const fechaCorta = (d) => d.toLocaleDateString('es-MX', { day: 'numeric', month: 'short' });
const mayuscula = (s) => s[0].toUpperCase() + s.slice(1);
const nombreMes = (mes) => mayuscula(deTexto(mes).toLocaleDateString('es-MX', { month: 'long', year: 'numeric' }));
const mesHoy = () => aTexto(hoy()).slice(0, 7);
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const tarjetaDe = (id) => datos.tarjetas.find((t) => t.id === id);
const activas = () => datos.tarjetas.filter((t) => !t.archivada);
const colorT = (t) => (COLORES.includes(t.color) ? t.color : 'azul');
const prestamoDe = (id) => datos.prestamos.find((p) => String(p.id) === String(id));
const prestamos = () => datos.prestamos.filter((p) => p.direccion !== 'medeben').map((p) => estadoPrestamo(datos, p, hoy()));
const bancoDe = (t) => t.banco || Object.keys(BANCOS).find((b) => b.toLowerCase() === t.nombre.toLowerCase()) || '';
const nombreMetodo = (id) => METODOS[id] || tarjetaDe(id)?.nombre || 'Otro método';
const ordenar = (l) => [...l].sort((a, b) => b.fecha.localeCompare(a.fecha) || b.id - a.id);

let vista = 'inicio';
let elegida = 0;
const abiertos = new Set();
const vistos = new Set();
let sugerencia = 0;
let consejo = 0;
let mesReporte = mesHoy();
let filtro = 'todos';
let busqueda = '';
let limite = 80;
let datos = cargar();

function cargar() {
  const crudo = localStorage.getItem(CLAVE);
  let d = null;
  try { d = JSON.parse(crudo); } catch { localStorage.setItem(CLAVE_ANTES, crudo); }
  if (d && !d.tarjetas) localStorage.setItem(CLAVE_ANTES, crudo);
  return normalizar(d);
}
function guardar() {
  try { localStorage.setItem(CLAVE, JSON.stringify(datos)); return true; } catch { toast('No se pudo guardar: tu teléfono no tiene espacio'); return false; }
}

let relojToast;
function toast(texto, deshacer) {
  const t = $('toast');
  const b = t.querySelector('button');
  t.querySelector('span').textContent = texto;
  b.hidden = !deshacer;
  b.onclick = () => { t.classList.remove('ver'); deshacer(); };
  if (t.showPopover) { if (t.matches(':popover-open')) t.hidePopover(); t.showPopover(); void t.offsetWidth; }
  t.classList.add('ver');
  clearTimeout(relojToast);
  relojToast = setTimeout(() => t.classList.remove('ver'), deshacer ? 5500 : 2800);
}
function confeti() {
  if (quieto.matches) return;
  const c = $('confeti');
  const x = c.getContext('2d');
  c.width = innerWidth; c.height = innerHeight;
  const colores = ['#2563eb', '#a3e635', '#fdba74', '#fde047', '#c4b5fd', '#f9a8d4'];
  const piezas = Array.from({ length: 120 }, (_, i) => ({ x: innerWidth / 2, y: innerHeight * .4, vx: (Math.random() - .5) * 15, vy: -Math.random() * 15 - 4, t: Math.random() * 7 + 5, g: Math.random() * 6, c: colores[i % 6] }));
  let n = 0;
  (function cuadro() {
    x.clearRect(0, 0, c.width, c.height);
    if (++n > 150) return;
    for (const p of piezas) {
      p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.g += .12;
      x.save(); x.translate(p.x, p.y); x.rotate(p.g); x.fillStyle = p.c; x.fillRect(-p.t / 2, -p.t / 4, p.t, p.t / 2); x.restore();
    }
    requestAnimationFrame(cuadro);
  })();
}

function textoEstado(e) {
  if (e.estado === 'pagado') return 'Corte pagado';
  if (e.estado === 'nada') return 'Nada por pagar';
  if (e.estado === 'vencido') return `Venció hace ${plural(-e.dias, 'día')}`;
  return e.dias === 0 ? 'Vence hoy' : e.dias === 1 ? 'Vence mañana' : `Faltan ${plural(e.dias, 'día')}`;
}
const diasPara = (fecha) => Math.round((fecha - hoy()) / DIA_MS);
const cercano = (fecha) => (diasPara(fecha) <= 7 ? 'pendiente' : 'nada');
function textoDias(fecha) {
  const n = diasPara(fecha);
  return n < 0 ? `Venció hace ${plural(-n, 'día')}` : n === 0 ? 'Vence hoy' : n === 1 ? 'Vence mañana' : `Faltan ${plural(n, 'día')}`;
}
function cobroDe(e) {
  if (e.pendiente > .005 || e.proximo < .005) return { siguiente: false, monto: e.pendiente, corte: e.corte, pago: e.limitePago, clase: e.estado, texto: textoEstado(e) };
  return { siguiente: true, monto: e.proximo, corte: e.proxCorte, pago: e.proxPago, clase: cercano(e.proxPago), texto: textoDias(e.proxPago) };
}
function filaPago(accion, id, icono, nombre, detalle, monto, clase, texto) {
  return `<li><button class="fila" data-accion="${accion}" data-id="${esc(id)}">${icono}<span class="info"><b>${esc(nombre)}</b><small>${detalle}</small></span>
    <span class="valor num">${monto}<small><span class="badge ${clase}">${texto}</span></small></span></button></li>`;
}
function filaMovimiento(m) {
  const t = tarjetaDe(m.tarjeta || m.metodo);
  let icono = m.categoria; let fondo = CATEGORIAS_GASTO[m.categoria] || '#d1d5db';
  let titulo = m.nota || m.categoria; let detalle = [m.nota && m.categoria]; let signo = '−'; let clase = '';
  if (m.tipo === 'gasto') {
    const plan = datos.planes.find((p) => p.id === m.planId);
    const deuda = m.prestamoId && prestamoDe(m.prestamoId);
    if (deuda) { titulo = `Pago a ${deuda.nombre}`; detalle = ['Préstamos', m.nota]; }
    detalle.push(nombreMetodo(m.metodo), plan && `a ${plan.meses} meses`);
  } else if (m.tipo === 'ingreso') {
    fondo = '#d9f99d'; signo = '+'; clase = 'mas-verde'; if (!m.nota) detalle = ['Ingreso'];
  } else if (m.tipo === 'pagoTarjeta') {
    icono = 'pago'; fondo = '#dbe7ff'; titulo = `Pago a ${t?.nombre || 'tarjeta'}`; detalle = [`Desde ${nombreMetodo(m.metodo).toLowerCase()}`, m.nota]; signo = ''; clase = 'neutro';
  } else {
    icono = 'tarjeta'; fondo = '#eef1f6'; titulo = `Saldo inicial ${t?.nombre || ''}`; detalle = [m.nota]; signo = ''; clase = 'neutro';
  }
  return `<li><button class="fila" data-accion="editar" data-id="${esc(m.id)}"><span class="ico" style="background:${fondo}">${ico(icono)}</span>
    <span class="info"><b>${esc(titulo)}</b><small>${esc(detalle.filter(Boolean).join(', '))}</small></span>
    <span class="valor num ${clase}">${signo}${dinero(m.monto)}</span></button></li>`;
}
function listaPorDia(lista) {
  let dia = ''; let html = '';
  const h = aTexto(hoy()); const ayer = aTexto(sumarDias(hoy(), -1));
  for (const m of lista) {
    if (m.fecha !== dia) {
      html += (dia ? '</ul>' : '') + `<p class="dia">${m.fecha === h ? 'Hoy' : m.fecha === ayer ? 'Ayer' : mayuscula(deTexto(m.fecha).toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long', year: m.fecha.slice(0, 4) === h.slice(0, 4) ? undefined : 'numeric' }))}</p><ul class="lista">`;
      dia = m.fecha;
    }
    html += filaMovimiento(m);
  }
  return html + '</ul>';
}
function porCategoria(lista) {
  const r = {};
  for (const m of lista) r[m.categoria] = (r[m.categoria] || 0) + m.monto;
  return Object.entries(r).sort((a, b) => b[1] - a[1]);
}
function delMes(mes) {
  const l = datos.movimientos.filter((m) => m.fecha.startsWith(mes));
  const gastos = l.filter((m) => m.tipo === 'gasto'); const ingresos = l.filter((m) => m.tipo === 'ingreso');
  return { gastos, ingresos, gastado: suma(gastos), ganado: suma(ingresos) };
}

function consejos(mes, estados) {
  const c = [];
  for (const e of estados) if (e.estado === 'vencido') c.push(`Tu pago de ${e.t.nombre} por ${dinero(e.pendiente)} ya venció. Págalo lo antes posible.`);
  for (const e of estados) if (e.estado === 'pendiente' && e.dias <= 5) c.push(`${e.t.nombre}: paga ${dinero(e.pendiente)} ${e.dias === 0 ? 'hoy' : e.dias === 1 ? 'mañana' : `en ${e.dias} días`} para no generar intereses.`);
  for (const e of estados) if (e.uso >= .7) c.push(`Ya usas ${Math.round(e.uso * 100)}% del límite de ${e.t.nombre}. Dale un descanso.`);
  for (const x of prestamos()) {
    if (x.atrasado) c.push(`Tienes un pago atrasado de ${x.p.nombre} por ${dinero(x.proximo.monto)}.`);
    else if (x.proximo && x.proximo.fecha - hoy() <= 5 * DIA_MS) c.push(`El ${fechaCorta(x.proximo.fecha)} toca pagar ${x.p.nombre}: ${x.proximo.estimado ? 'unos ' : ''}${dinero(x.proximo.monto)}.`);
  }
  for (const e of estados) if (casiCero(e.pendiente) && e.proximo > 0) c.push(`Para el corte del ${fechaCorta(e.proxCorte)} de ${e.t.nombre} llevas ${dinero(e.proximo)}. Se paga antes del ${fechaCorta(e.proxPago)}.`);
  const idea = recomendarAhorro(datos, hoy());
  if (idea && idea.nivel !== 'descansa' && !estadoAhorro(datos, hoy()).deHoy) c.push(`Para tu ahorro de hoy te recomiendo el cuadrito ${idea.opciones[0]}.`);
  if (mes.ganado && mes.gastado > mes.ganado) c.push(`Este mes gastaste ${dinero(mes.gastado - mes.ganado)} más de lo que entró. ¡A frenarle tantito!`);
  if (mes.gastado) { const [cat, monto] = porCategoria(mes.gastos)[0]; c.push(`Donde más gastas este mes es en ${cat}: ${Math.round(monto / mes.gastado * 100)}% de tus gastos.`); }
  for (const e of estados) c.push(`Lo que compres hoy con ${e.t.nombre} lo pagas hasta el ${fechaCorta(pagoSiComproHoy(e.t))}.`);
  if (!estados.length) c.push('Agrega tus tarjetas y te aviso cuándo toca pagar cada una.');
  if (!datos.movimientos.length) c.unshift('¡Hola! Anota tu primer gasto con el botón de más.');
  return c;
}
function pagoSiComproHoy(t) { return ultimoCorte(t, sumarDias(corteQueCierra(t, hoy()), 1)).limitePago; }

function vistaInicio() {
  const mes = delMes(mesHoy());
  const estados = activas().map((t) => estadoTarjeta(datos, t, hoy()));
  const lista = consejos(mes, estados);
  const queda = mes.ganado - mes.gastado;
  const apartado = datos.ahorro.filter((x) => x.fecha.startsWith(mesHoy())).reduce((s, x) => s + x.n, 0);
  const pagos = [
    ...estados.map((e) => {
      const cobro = cobroDe(e);
      return { orden: cobro.monto > 0 ? cobro.pago : Infinity, html: filaPago('ver-tarjeta', e.t.id, `<span class="mini-tarjeta ${colorT(e.t)}"></span>`, e.t.nombre, cobro.monto > 0 ? `Pagar antes del ${fechaCorta(cobro.pago)}` : `Próximo corte: ${fechaCorta(e.proxCorte)}`, dinero(cobro.monto), cobro.clase, cobro.texto) };
    }),
    ...prestamos().filter((x) => x.proximo).map((x) => ({ orden: x.proximo.fecha, html: filaPago('ver-prestamo', x.p.id, `<span class="ico" style="background:${CATEGORIAS_GASTO.Préstamos}">${ico(x.p.clase)}</span>`, x.p.nombre, `Pagar el ${fechaCorta(x.proximo.fecha)}`, dinero(x.proximo.monto), x.atrasado ? 'vencido' : cercano(x.proximo.fecha), textoDias(x.proximo.fecha)) })),
  ].sort((a, b) => a.orden - b.orden);
  const recientes = ordenar(datos.movimientos).slice(0, 5);
  return `
    <button class="coco-fila" data-accion="consejo" aria-label="Otro consejo del coco"><img src="logo.png" alt="" width="257" height="233"><span class="burbuja" id="consejo">${esc(lista[consejo % lista.length])}</span></button>
    <section class="hero ${queda < 0 ? 'negativo' : ''}"><small>Te queda de ${nombreMes(mesHoy()).split(' ')[0].toLowerCase()}</small><strong class="num" data-cuenta="${queda}">${dinero(queda)}</strong>
      <div class="par"><div><span><i class="punto" style="background:var(--acento)"></i>Ingresos</span><strong class="num">${dinero(mes.ganado)}</strong></div>
      <div><span><i class="punto" style="background:var(--gasto)"></i>Gastos</span><strong class="num">${dinero(mes.gastado)}</strong></div></div>${apartado ? `<button class="apartado" data-ir="ahorro">${ico('ahorro')}Este mes apartaste ${dinero(apartado)} en tu ahorro</button>` : ''}</section>
    <section class="panel"><div class="panel-top"><h2>Próximos pagos</h2><button class="link" data-accion="${estados.length ? 'ver-tarjetas' : 'nueva-tarjeta'}">${estados.length ? 'Ver tarjetas' : 'Agregar'}</button></div>
      ${pagos.length ? `<ul class="lista">${pagos.map((x) => x.html).join('')}</ul>` : '<p class="vacio">Pon el día de corte y de pago de cada tarjeta para llevar el control aquí.</p>'}</section>
    <section class="panel"><div class="panel-top"><h2>¿En qué se va mi dinero?</h2><button class="link" data-ir="reportes">Ver reportes</button></div>${dona(mes)}</section>
    <section class="panel"><div class="panel-top"><h2>Últimos movimientos</h2><button class="link" data-ir="historial">Ver todos</button></div>
      ${recientes.length ? listaPorDia(recientes) : '<p class="vacio">Aquí aparecerá lo que vayas anotando.</p>'}</section>`;
}
function dona({ gastos, gastado }) {
  if (!gastado) return '<p class="vacio">Todavía no hay gastos este mes.</p>';
  const C = 2 * Math.PI * 50; let giro = 0;
  const cats = porCategoria(gastos);
  const arcos = cats.map(([cat, monto]) => {
    const largo = monto / gastado * C; const inicio = giro; giro += largo;
    return `<circle cx="60" cy="60" r="50" stroke="${CATEGORIAS_GASTO[cat] || '#d1d5db'}" data-cat="${esc(cat)}" data-accion="categoria" data-largo="${cats.length > 1 ? Math.max(largo - 1.5, .5) : largo}" style="stroke-dasharray:0 ${C};stroke-dashoffset:${-inicio}"/>`;
  }).join('');
  return `<div id="dona" data-total="${gastado}"><div class="dona-wrap"><svg viewBox="0 0 120 120" aria-hidden="true">${arcos}</svg><div class="dona-centro"><small>Gastado este mes</small><b class="num">${dinero(gastado)}</b></div></div>
    <div class="leyenda">${cats.map(([cat, monto]) => `<button data-accion="categoria" data-cat="${esc(cat)}" data-monto="${monto}"><i class="punto" style="background:${CATEGORIAS_GASTO[cat] || '#d1d5db'}"></i><span>${esc(cat)}</span><span class="num">${dinero(monto)} (${Math.round(monto / gastado * 100)}%)</span></button>`).join('')}</div></div>`;
}

function vistaTarjetas() {
  const lista = activas();
  const archivadas = datos.tarjetas.filter((t) => t.archivada);
  const guardadas = archivadas.length ? `<section class="panel"><h2>Tarjetas archivadas</h2><ul class="lista">${archivadas.map((t) => `<li class="fila"><span class="mini-tarjeta ${colorT(t)}"></span><span class="info"><b>${esc(t.nombre)}</b></span><button class="link" data-accion="recuperar" data-id="${esc(t.id)}">Recuperar</button></li>`).join('')}</ul></section>` : '';
  if (!lista.length) return `<section class="panel invita"><img src="logo.png" alt="" width="257" height="233"><h2>Agrega tu primera tarjeta</h2><p>Dime su día de corte y de pago, y yo llevo la cuenta de cuánto y cuándo pagar.</p><button class="btn" data-accion="nueva-tarjeta">Agregar tarjeta</button></section>${guardadas}`;
  elegida = Math.min(elegida, lista.length - 1);
  return `<div class="panel-top" style="margin:0"><h2>Mis tarjetas</h2><button class="btn-sec chico" data-accion="nueva-tarjeta">${ico('mas')}Nueva tarjeta</button></div>
    <div class="carrusel ${lista.length > 1 ? 'varias' : ''}" id="carrusel">${lista.map((t, i) => {
      const e = estadoTarjeta(datos, t, hoy());
      return `<button class="credito ${colorT(t)} ${i === elegida ? 'activa' : ''}" data-accion="elegir" data-i="${i}"><span class="arriba"><span>${esc(t.nombre)}${bancoDe(t) && bancoDe(t) !== t.nombre && bancoDe(t) !== 'Otro' ? `<small>${esc(bancoDe(t))}</small>` : ''}</span><i class="chip-sim"></i></span>
        <span><small>${e.deuda < -.005 ? 'Saldo a favor' : 'Debes en total'}</small><span class="deuda num">${dinero(Math.abs(e.deuda))}</span></span>
        <span class="abajo"><span><small>Corte</small><b>día ${t.corte}</b></span><span><small>Pago</small><b>día ${t.pago}</b></span>${t.limite ? `<span><small>Disponible</small><b class="num">${dinero(e.disponible)}</b></span>` : ''}</span></button>`;
    }).join('')}</div>
    ${lista.length > 1 ? `<div class="puntos" aria-hidden="true">${lista.map((_, i) => `<i class="${i === elegida ? 'activo' : ''}"></i>`).join('')}</div>` : ''}
    <div id="detalle">${detalleTarjeta(lista[elegida])}</div>${guardadas}`;
}
function detalleTarjeta(t) {
  const h = hoy(); const e = estadoTarjeta(datos, t, h); const id = esc(t.id);
  const cobro = cobroDe(e); const fin = cobro.siguiente ? e.proxPago : e.proxCorte;
  const pos = (d) => Math.min(100, Math.max(0, (d - e.corte) / (fin - e.corte) * 100));
  const base = Math.max(t.limite, Math.max(e.saldoActual, 0) + e.aMeses) || 1;
  const partes = [['Disponible', t.limite ? Math.max(e.disponible, 0) : 0, COLOR_BARRA.disponible], ['Saldo actual', Math.max(e.saldoActual, 0), COLOR_BARRA.actual], ['Compras a meses', e.aMeses, COLOR_BARRA.meses]];
  const planes = [...e.planes].sort((a, b) => a.s.terminado - b.s.terminado || b.p.id - a.p.id);
  return `<section class="panel"><div class="cobro"><div><small>${cobro.siguiente ? 'Va para el corte' : 'Por pagar del corte'} del ${fechaCorta(cobro.corte)}</small><strong class="num">${dinero(cobro.monto)}</strong>${e.pagado > 0 && e.pendiente > 0 ? `<small>Ya pagaste ${dinero(e.pagado)} de ${dinero(e.saldoAlCorte)}</small>` : ''}</div><span class="badge ${cobro.clase}">${cobro.texto}</span></div>
      <div class="linea" aria-hidden="true"><i class="tramo" style="width:${pos(cobro.siguiente ? e.proxCorte : e.limitePago)}%"></i><i class="hoy" style="left:${pos(h)}%"><span>Hoy</span></i></div>
      <div class="fechas"><div><small>Cortó</small><b>${fechaCorta(e.corte)}</b></div>${cobro.siguiente ? `<div><small>Próximo corte</small><b>${fechaCorta(e.proxCorte)}</b></div><div><small>Paga antes del</small><b>${fechaCorta(e.proxPago)}</b></div>` : `<div><small>Paga antes del</small><b>${fechaCorta(e.limitePago)}</b></div><div><small>Próximo corte</small><b>${fechaCorta(e.proxCorte)}</b></div>`}</div>
      <p class="nota">Lo que compres hoy lo pagas hasta el ${fechaCorta(pagoSiComproHoy(t))}.</p>
      <div class="botones"><button class="btn-sec" data-accion="editar-tarjeta" data-id="${id}">Editar</button><button class="btn" data-accion="pagar" data-id="${id}">Registrar pago</button></div></section>
    ${cobro.siguiente ? '' : `<section class="panel"><div class="cobro"><div><small>Tu próximo corte va en</small><strong class="num">${dinero(e.proximo)}</strong><small>Se paga antes del ${fechaCorta(e.proxPago)}${e.cuotaProxima ? `. Incluye ${dinero(e.cuotaProxima)} de mensualidades` : ''}</small></div></div></section>`}
    <section class="panel"><div class="panel-top"><h2>${t.limite ? `Límite de ${dinero(t.limite)}` : 'Lo que debes'}</h2>${t.limite ? `<small>Usas ${Math.round(e.uso * 100)}%</small>` : ''}</div>
      <div class="apilada" aria-hidden="true">${partes.filter((p) => p[1] > 0).map((p) => `<span style="width:${p[1] / base * 100}%;background:${p[2]}"></span>`).join('')}</div>
      <ul class="desglose">${partes.filter((p) => p[0] !== 'Disponible' || t.limite).map((p) => `<li><i class="punto" style="background:${p[2]}"></i>${p[0]}<b class="num">${dinero(p[0] === 'Saldo actual' ? e.saldoActual : p[0] === 'Disponible' ? e.disponible : p[1])}</b></li>`).join('')}</ul></section>
    <section class="panel"><div class="panel-top"><h2>Compras a meses</h2><button class="btn-sec chico" data-accion="nuevo-plan" data-id="${id}">${ico('mas')}Agregar</button></div>
      ${planes.length ? planes.map(({ p, s }) => `<div class="plan"><div><b>${esc(p.descripcion)}</b><b class="num">${dinero(p.mensualidad)} al mes</b></div><div class="pista"><i style="width:${s.avance * 100}%"></i></div>
        <div class="pie"><small>${s.terminado ? 'Terminada' : `Van ${s.cobradas} de ${p.meses}, faltan ${dinero(s.restante)}`}</small><button class="link" data-accion="borrar-plan" data-id="${esc(p.id)}">Borrar</button></div></div>`).join('') : '<p class="vacio">No tienes compras a meses en esta tarjeta.</p>'}</section>`;
}

function vistaPrestamos() {
  const lista = prestamos().sort((a, b) => a.terminado - b.terminado || (a.proximo?.fecha || 0) - (b.proximo?.fecha || 0));
  if (!lista.length) return `<section class="panel invita"><img src="logo.png" alt="" width="257" height="233"><h2>Lleva aquí tus préstamos</h2><p>Pon cuánto debes y en cuántos meses. Luego anotas lo que toca cada mes, adelantas pagos o lo liquidas.</p><button class="btn" data-accion="nuevo-prestamo">Agregar préstamo</button></section>`;
  const vivos = lista.filter((x) => !x.terminado);
  return `<div class="panel-top" style="margin:0"><h2>Mis préstamos</h2><button class="btn-sec chico" data-accion="nuevo-prestamo">${ico('mas')}Agregar</button></div>
    <section class="hero" style="padding-top:18px"><small>Debes en préstamos</small><strong class="num">${dinero(vivos.reduce((s, x) => s + x.restante, 0))}</strong><small>${vivos.length ? plural(vivos.length, 'préstamo activo', 'préstamos activos') : '¡Ya no debes ninguno!'}</small></section>
    ${lista.map(tarjetaPrestamo).join('')}`;
}
function tarjetaPrestamo(x) {
  const { p } = x; const id = esc(p.id); const abierto = abiertos.has(String(p.id));
  return `<section class="panel prestamo"><div class="cabeza"><span class="ico" style="background:${CATEGORIAS_GASTO.Préstamos}">${ico(p.clase)}</span><div class="info"><b>${esc(p.nombre)}</b><small>${CLASES[p.clase] || 'Banco'}</small></div><button class="link" data-accion="editar-prestamo" data-id="${id}" aria-label="Editar ${esc(p.nombre)}">Editar</button></div>
    <div class="cobro"><div><small>${x.terminado ? 'Pagaste en total' : 'Te falta pagar'}</small><strong class="num">${dinero(x.terminado ? x.pagado : x.restante)}</strong></div><span class="badge ${x.terminado ? 'pagado' : x.atrasado ? 'vencido' : 'nada'}">${x.terminado ? 'Liquidado' : x.atrasado ? 'Atrasado' : plural(x.pendientes.length, 'mes', 'meses')}</span></div>
    <div class="pista"><i class="${x.terminado ? 'listo' : ''}" style="width:${x.avance * 100}%"></i></div>
    <div class="pie"><small>${x.terminado ? '' : `Pagado: ${dinero(x.pagado)} de ${dinero(p.total)}`}</small>${x.descuento ? `<small><b>Te ahorraste ${dinero(x.descuento)}</b></small>` : ''}</div>
    ${x.proximo ? `<div class="siguiente"><div><small>${x.proximo.estimado ? 'Próximo pago (estimado)' : 'Próximo pago'}</small><b>${fechaCorta(x.proximo.fecha)}</b></div><b class="num">${dinero(x.proximo.monto)}</b></div>
      ${x.sinRepartir ? `<p class="nota">A los meses que anotaste les faltan ${dinero(x.sinRepartir)} para cubrir lo que debes.</p>` : ''}
      <div class="botones"><button class="btn-sec" data-accion="liquidar" data-id="${id}">Liquidar</button><button class="btn" data-accion="pagar-prestamo" data-id="${id}">Registrar pago</button></div>` : ''}
    ${x.filas.length ? `<button class="ver-meses" data-accion="abrir-prestamo" data-id="${id}" aria-expanded="${abierto}">${abierto ? 'Ocultar meses' : 'Ver mes por mes'}</button>` : ''}
    ${abierto ? `<ul class="lista meses">${x.filas.map((f) => filaMes(p, f)).join('')}</ul>` : ''}</section>`;
}
function filaMes(p, f) {
  const hecho = f.pagos.length > 0; const varios = f.pagos.find((m) => m.mesesPrestamo.length > 1);
  const incluido = varios && f.pagos.length === 1 && varios.mesesPrestamo[0] !== f.mes;
  const nota = hecho ? (varios ? `Pagado junto con otros meses` : `Pagado el ${fechaCorta(deTexto(f.pagos[0].fecha))}`) : `${f.atrasado ? 'Atrasado, era' : 'Toca'} el ${fechaCorta(f.fecha)}`;
  return `<li><button class="fila ${hecho ? 'hecho' : f.atrasado ? 'tarde' : ''}" ${hecho ? `data-accion="editar" data-id="${esc(f.pagos[0].id)}"` : `data-accion="monto-mes" data-id="${esc(p.id)}" data-mes="${f.mes}"`}><span class="palomita">${ico('listo')}</span>
    <span class="info"><b>${nombreMes(f.mes)}</b><small>${nota}</small></span><span class="valor num">${incluido ? 'Incluido' : dinero(hecho ? suma(f.pagos) : f.monto)}<small>${hecho ? (varios && !incluido ? `por ${varios.mesesPrestamo.length} meses` : '') : f.estimado ? 'estimado' : 'anotado'}</small></span></button></li>`;
}

function vistaReportes() {
  const mes = delMes(mesReporte); const antes = delMes(mesMas(mesReporte, -1));
  const meses = [-5, -4, -3, -2, -1, 0].map((n) => mesMas(mesReporte > mesMas(mesHoy(), -6) ? mesHoy() : mesReporte, n));
  const series = meses.map((m) => ({ m, ...delMes(m) }));
  const tope = Math.max(1, ...series.flatMap((s) => [s.ganado, s.gastado]));
  const cats = porCategoria(mes.gastos); const previas = Object.fromEntries(porCategoria(antes.gastos));
  const metodos = {};
  for (const g of mes.gastos) metodos[g.metodo] = (metodos[g.metodo] || 0) + g.monto;
  const formas = Object.entries(metodos).sort((a, b) => b[1] - a[1]);
  const queda = mes.ganado - mes.gastado;
  const compara = (a, b) => (!b ? 'Sin gasto el mes anterior' : casiCero(a - b) ? 'Igual que el mes anterior' : `${dinero(Math.abs(a - b))} ${a > b ? 'más' : 'menos'} que el mes anterior`);
  const barra = (nombre, monto, mayor, color, nota) => `<div class="categoria"><div><b>${esc(nombre)}</b><span class="num">${dinero(monto)}</span></div><div class="pista"><i style="width:${monto / mayor * 100}%;background:${color}"></i></div><small>${nota}</small></div>`;
  return `<div class="mes-nav"><button data-accion="mes" data-n="-1" aria-label="Mes anterior">‹</button><h2>${nombreMes(mesReporte)}</h2><button data-accion="mes" data-n="1" aria-label="Mes siguiente" ${mesReporte >= mesHoy() ? 'disabled' : ''}>›</button></div>
    <section class="hero ${queda < 0 ? 'negativo' : ''}" style="padding-top:18px"><small>${queda < 0 ? 'Gastaste de más' : 'Te quedó'}</small><strong class="num">${dinero(Math.abs(queda))}</strong><small>${mes.ganado && queda >= 0 ? `Guardaste ${Math.round(queda / mes.ganado * 100)}% de lo que entró` : ''}</small>
      <div class="par"><div><span>Ingresos</span><strong class="num">${dinero(mes.ganado)}</strong></div><div><span>Gastos</span><strong class="num">${dinero(mes.gastado)}</strong></div></div></section>
    <section class="panel"><div class="panel-top"><h2>Mes por mes</h2><div class="claves"><span><i class="punto" style="background:var(--acento)"></i>Ingresos</span><span><i class="punto" style="background:var(--gasto)"></i>Gastos</span></div></div>
      <div class="barras">${series.map((s, i) => `<button data-accion="ver-mes" data-mes="${s.m}" aria-pressed="${s.m === mesReporte}" aria-label="${nombreMes(s.m)}: ingresos ${dinero(s.ganado)}, gastos ${dinero(s.gastado)}"><span class="columnas" style="--i:${i}"><i style="height:${s.ganado / tope * 100}%;background:var(--acento)"></i><i style="height:${s.gastado / tope * 100}%;background:var(--gasto)"></i></span>${deTexto(s.m).toLocaleDateString('es-MX', { month: 'short' }).replace('.', '')}</button>`).join('')}</div></section>
    <section class="panel"><h2>Gastos por categoría</h2>${cats.length ? cats.map(([c, m]) => barra(c, m, cats[0][1], CATEGORIAS_GASTO[c] || '#d1d5db', compara(m, previas[c]))).join('') : '<p class="vacio">No hay gastos en este mes.</p>'}</section>
    ${formas.length ? `<section class="panel"><h2>Con qué pagaste</h2>${formas.map(([k, m]) => barra(nombreMetodo(k), m, formas[0][1], 'var(--gasto)', `${Math.round(m / mes.gastado * 100)}% de tus gastos`)).join('')}</section>` : ''}`;
}

function resultadosHistorial() {
  const q = busqueda.trim().toLocaleLowerCase('es');
  const lista = ordenar(datos.movimientos).filter((m) => (filtro === 'todos' || (filtro === 'prestamos' ? m.categoria === 'Préstamos' : m.tipo === filtro))
    && (!q || `${m.nota || ''} ${m.categoria} ${nombreMetodo(m.tarjeta || m.metodo)}`.toLocaleLowerCase('es').includes(q)));
  if (!lista.length) return `<p class="vacio">${datos.movimientos.length ? 'No encontré movimientos así.' : 'Aún no hay movimientos. Agrega uno con el botón de más.'}</p>`;
  return listaPorDia(lista.slice(0, limite)) + (lista.length > limite ? '<button class="btn-sec" data-accion="mas-historial">Ver más</button>' : '');
}
function vistaHistorial() {
  return `<input class="buscar" id="buscar" type="search" enterkeyhint="search" placeholder="Buscar un movimiento" aria-label="Buscar un movimiento" value="${esc(busqueda)}">
    <div class="chips filtros">${chips('filtro', Object.entries(FILTROS), filtro)}</div><section class="panel" id="resultados">${resultadosHistorial()}</section>`;
}

const cuadroDe = (n) => document.querySelector(`.cuadro[data-n="${n}"]`);
const TACHE = '<svg class="tache" viewBox="0 0 40 40" aria-hidden="true"><path pathLength="1" d="M7 8c8 7 15 15 26 25"/><path pathLength="1" d="M33 6C25 15 17 22 7 34"/></svg>';
function razonAhorro(r) {
  const { pago } = r;
  const cuando = pago && (pago.dias < 0 ? `ya venció tu pago de ${pago.nombre}` : pago.dias === 0 ? `hoy vence ${pago.nombre}` : pago.dias === 1 ? `mañana vence ${pago.nombre}` : `en ${pago.dias} días pagas ${pago.nombre}`);
  const conPago = pago && `${mayuscula(cuando)}: ${dinero(pago.monto)}.`;
  const guardado = r.falta && r.total ? ` Si te hace falta para pagar, en tu ahorro llevas ${dinero(r.total)}.` : '';
  if (r.nivel === 'descansa') return `${conPago || 'Andas corto de dinero.'} Ya tachaste los cuadritos chicos y el menor que queda es el ${r.opciones[0]}. Hoy puedes descansar.${guardado}`;
  if (r.nivel === 'sinIngresos') return `${conPago ? `${conPago} ` : ''}No has anotado ingresos en los últimos 30 días, así que te sugiero algo ligero. Anótalos y te recomiendo mejor.`;
  if (r.nivel === 'sinDinero') return `Has gastado casi todo lo que entró en los últimos 30 días${pago ? ` y ${cuando}` : ''}. Hoy algo chiquito para no perder el ritmo.${guardado}`;
  if (r.nivel === 'pagos') return `${conPago} Primero aparta para eso y hoy ahorra algo chiquito.${guardado}`;
  if (r.nivel === 'urge') return `${conPago} Según lo que has anotado te alcanza, pero mejor ve ligero.`;
  if (r.nivel === 'ligero') return `Según lo que has anotado, tienes unos ${dinero(r.dinero)}. ${conPago ? `${conPago} ` : ''}Con este vas tranquilo.`;
  return `¡Vas muy bien! Según lo que has anotado, tienes unos ${dinero(r.dinero)}.${conPago ? ` ${conPago} Ya lo tomé en cuenta.` : ' Aprovecha para tachar uno grande.'}`;
}
function panelSugerencia(a) {
  const r = recomendarAhorro(datos, hoy());
  if (!r) return `<section class="panel sugerencia"><img src="logo.png" alt="" width="257" height="233"><div><h2>¡Completaste los 365!</h2><p>Juntaste ${dinero(a.total)}. ¡Qué orgullo, Coco!</p></div></section>`;
  const n = r.opciones[sugerencia % r.opciones.length];
  const titulo = a.deHoy ? `Hoy ya ahorraste ${dinero(a.deHoy)}` : r.nivel === 'descansa' ? 'Hoy puedes descansar' : `Hoy te recomiendo el <b>${n}</b>`;
  return `<section class="panel sugerencia" id="sugerencia"><img src="logo.png" alt="" width="257" height="233"><div><h2>${titulo}</h2><p>${a.deHoy ? 'Vuelve mañana por otro cuadrito. Si quieres, puedes adelantar.' : esc(razonAhorro(r))}</p></div>
    <div class="botones">${r.opciones.length > 1 ? '<button class="btn-sec" data-accion="otra-sugerencia">Ver otro</button>' : ''}<button class="${a.deHoy || r.nivel === 'descansa' ? 'btn-sec' : 'btn'}" data-accion="cuadro" data-n="${n}">${a.deHoy ? 'Adelantar' : 'Elegir'} el ${n}</button></div></section>`;
}
function vistaAhorro() {
  const a = estadoAhorro(datos, hoy()); const sonido = datos.config.sonido !== false;
  const bloques = Array.from({ length: Math.ceil(CUADROS / BLOQUE) }, (_, i) => ({ i, de: i * BLOQUE + 1, a: Math.min((i + 1) * BLOQUE, CUADROS) }));
  return `<section class="hero ahorro" style="padding-top:18px"><small>Llevas ahorrado</small><strong class="num" data-cuenta="${a.total}">${dinero(a.total)}</strong>
      <div class="pista"><i style="width:${a.total / META_AHORRO * 100}%"></i></div><div class="pie"><small>${a.cuantos} de ${CUADROS} cuadritos</small><small>Meta: ${dinero(META_AHORRO)}</small></div>
      ${a.racha > 1 ? `<small class="racha">Llevas ${a.racha} días seguidos ahorrando</small>` : ''}</section>
    ${panelSugerencia(a)}
    <div class="panel-top" style="margin:0"><h2>Elige un cuadrito</h2><button class="btn-sec chico" data-accion="sonido" aria-pressed="${sonido}">${ico(sonido ? 'sonido' : 'mudo')}${sonido ? 'Con sonido' : 'Sin sonido'}</button></div>
    <div class="saltos">${bloques.map((b) => `<button class="btn-sec chico" data-accion="salto" data-i="${b.i}">${b.de} a ${b.a}</button>`).join('')}</div>
    ${bloques.map((b) => {
      const nums = Array.from({ length: b.a - b.de + 1 }, (_, i) => b.de + i);
      return `<section class="panel bloque ${vistos.has(b.i) ? 'listo' : ''}" data-i="${b.i}" aria-label="Cuadritos del ${b.de} al ${b.a}"><div class="pie"><b>${b.de} a ${b.a}</b><small>${nums.filter((n) => a.hechos.has(n)).length} de ${nums.length}</small></div>
        <div class="cuadros">${nums.map((n, i) => `<button class="cuadro num ${a.hechos.has(n) ? 'hecho' : ''}" style="--i:${i}" data-accion="cuadro" data-n="${n}" aria-label="Cuadrito ${n}${a.hechos.has(n) ? ', ya ahorrado' : ''}">${n}${a.hechos.has(n) ? TACHE : ''}</button>`).join('')}</div></section>`;
    }).join('')}`;
}
let miron;
function mirarBloques() {
  miron?.disconnect();
  miron = new IntersectionObserver((lista) => lista.forEach((x) => {
    if (!x.isIntersecting) return;
    vistos.add(Number(x.target.dataset.i)); x.target.classList.add('visto'); miron.unobserve(x.target);
  }), { rootMargin: '0px 0px -70px 0px' });
  document.querySelectorAll('.bloque:not(.listo)').forEach((x) => miron.observe(x));
}

let audio;
function prepararAudio() {
  if (datos.config.sonido === false) return;
  try { audio ||= new (window.AudioContext || window.webkitAudioContext)(); audio.resume().catch(() => {}); } catch { audio = null; }
}
const suena = () => audio && audio.state === 'running' && datos.config.sonido !== false;
function sonarRayon() {
  if (!suena()) return;
  [[0, 2100, 3400], [.27, 3200, 1900]].forEach(([espera, f0, f1]) => {
    const t = audio.currentTime + espera; const dura = .2; const largo = Math.floor(audio.sampleRate * dura);
    const b = audio.createBuffer(1, largo, audio.sampleRate); const d = b.getChannelData(0);
    let grano = 1;
    for (let i = 0; i < largo; i++) { if (i % 90 === 0) grano = .35 + Math.random() * .65; d[i] = (Math.random() * 2 - 1) * grano; }
    const s = audio.createBufferSource(); const f = audio.createBiquadFilter(); const g = audio.createGain();
    s.buffer = b; f.type = 'bandpass'; f.Q.value = 1.1;
    f.frequency.setValueAtTime(f0, t); f.frequency.linearRampToValueAtTime(f1, t + dura);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.5, t + .025); g.gain.setValueAtTime(.5, t + dura * .7); g.gain.linearRampToValueAtTime(.0001, t + dura);
    s.connect(f).connect(g).connect(audio.destination); s.start(t);
  });
}
function sonarNotas(notas, tipo = 'triangle', paso = .09) {
  if (!suena()) return;
  notas.forEach((hz, i) => {
    const t = audio.currentTime + i * paso; const o = audio.createOscillator(); const g = audio.createGain();
    o.type = tipo; o.frequency.value = hz;
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.16, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + .32);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .34);
  });
}

let relojCoco;
function cocoSale(clase, titulo, texto, boton = '', dura = 4500) {
  const c = $('coco-sale');
  c.className = 'coco-sale';
  c.firstElementChild.innerHTML = `<b>${esc(titulo)}</b><span>${esc(texto)}</span>${boton}`;
  void c.offsetWidth;
  c.classList.add('ver', clase);
  clearTimeout(relojCoco); relojCoco = setTimeout(guardarCoco, dura);
}
function guardarCoco() { clearTimeout(relojCoco); $('coco-sale').classList.remove('ver'); }
$('coco-sale').addEventListener('click', guardarCoco);

function festejar(n) {
  const a = estadoAhorro(datos, hoy());
  const hitos = { 1: '¡Tu primer cuadrito!', 7: '¡7 cuadritos!', 30: '¡30 cuadritos!', 50: '¡50 cuadritos!', 100: '¡100 cuadritos!', 183: '¡Pasaste la mitad!', 300: '¡300 cuadritos!', 365: '¡Completaste el reto!' };
  const frases = ['¡Eso, Coco!', '¡Bien hecho!', '¡Qué pro!', '¡Así se hace!', '¡Uno más!'];
  cocoSale('fiesta', hitos[a.cuantos] || frases[a.cuantos % frases.length], `Guardaste ${dinero(n)}. Ya llevas ${dinero(a.total)}.`, '', 2900);
  confeti(); sonarNotas(hitos[a.cuantos] ? [523, 659, 784, 1047] : [523, 659, 784]);
}
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
async function llevarA(x) {
  const r = x.getBoundingClientRect();
  if (r.top > 90 && r.bottom < innerHeight - 120) return;
  x.scrollIntoView({ block: 'center', behavior: quieto.matches ? 'auto' : 'smooth' });
  let antes = null;
  for (let i = 0; i < 25; i++) { await espera(70); const y = x.getBoundingClientRect().top; if (y === antes) return; antes = y; }
}
function quitarCuadro(n) { datos.ahorro = datos.ahorro.filter((x) => x.n !== n); guardar(); pintar(); }
async function tachar(n) {
  if (datos.ahorro.some((x) => x.n === n)) return;
  const nuevo = { n, fecha: aTexto(hoy()) };
  datos.ahorro.push(nuevo);
  if (!guardar()) { datos.ahorro.pop(); return; }
  sugerencia = 0; vistos.add(Math.floor((n - 1) / BLOQUE));
  cerrar(); pintar();
  const c = cuadroDe(n);
  c.classList.add('por-marcar');
  await espera(quieto.matches ? 0 : 260);
  await llevarA(c);
  if (!c.isConnected || !datos.ahorro.includes(nuevo)) return;
  c.classList.replace('por-marcar', 'marcando');
  sonarRayon();
  await espera(620);
  if (!datos.ahorro.includes(nuevo)) return;
  festejar(n);
  toast(`Cuadrito ${n} tachado`, () => { guardarCoco(); quitarCuadro(n); });
}
function hojaCuadro(n) {
  const r = recomendarAhorro(datos, hoy()); const hoyLleva = estadoAhorro(datos, hoy()).deHoy;
  const corto = !['sinIngresos', 'descansa'].includes(r.nivel) && n > Math.max(r.disponible, 5);
  abrir(`<form novalidate class="elegido"><h2>Elegiste el cuadrito ${n}</h2><div class="cuadro-grande num">${n}</div>
    <div><p>Hoy te toca ahorrar</p><strong class="num">${dinero(n)}</strong></div>
    ${corto ? `<p class="nota alerta" style="margin:0">Es más de lo que te queda libre después de tus gastos y pagos. Te conviene el ${r.opciones[0]}.</p>` : hoyLleva ? `<p class="nota" style="margin:0">Hoy ya ahorraste ${dinero(hoyLleva)}. Este sería un adelanto.</p>` : ''}
    <div class="botones"><button type="button" class="btn-sec" data-accion="cerrar">Elegir otro</button><button class="btn">Ya lo guardé</button></div></form>`, () => { prepararAudio(); tachar(n); });
}
let negativas = 0;
function cocoNiega(n) {
  const dia = fechaCorta(deTexto(datos.ahorro.find((x) => x.n === n).fecha));
  const frases = [['¡Ese ya no se puede!', `Ya elegiste el ${n} el ${dia}. Busca uno sin tache.`], ['¡Epa, ese ya está tachado!', `Guardaste ${dinero(n)} el ${dia}. Elige otro.`], ['¡No hagas trampa, Coco!', `El ${n} ya lo ahorraste el ${dia}.`]];
  const [titulo, texto] = frases[negativas++ % frases.length];
  prepararAudio(); sonarNotas([220, 175], 'sine', .14);
  cocoSale('niega', titulo, texto, `<button data-accion="quitar-cuadro" data-n="${n}">Lo marqué por error</button>`);
}

const VISTAS = { inicio: vistaInicio, tarjetas: vistaTarjetas, prestamos: vistaPrestamos, ahorro: vistaAhorro, reportes: vistaReportes, historial: vistaHistorial };
function pintar(entra = false) {
  const hora = new Date().getHours();
  $('saludo').textContent = `${hora < 12 ? 'Buenos días' : hora < 19 ? 'Buenas tardes' : 'Buenas noches'}, Coco`;
  const c = $('contenido');
  c.classList.remove('entra');
  c.innerHTML = VISTAS[vista]();
  [...c.children].forEach((x, i) => x.style.setProperty('--d', Math.min(i, 6)));
  if (entra) { void c.offsetWidth; c.classList.add('entra'); }
  document.querySelectorAll('.tab, .icono-btn[data-ir]').forEach((b) => (b.dataset.ir === vista ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')));
  const indicador = document.querySelector('.tab-indicador');
  indicador.hidden = PESTANAS[vista] === undefined;
  if (!indicador.hidden) indicador.style.transform = `translateX(${PESTANAS[vista] * 100}%)`;
  requestAnimationFrame(() => requestAnimationFrame(() => document.querySelectorAll('#dona circle').forEach((x) => { x.style.strokeDasharray = `${x.dataset.largo} 400`; })));
  if (vista === 'ahorro') mirarBloques();
  const n = c.querySelector('[data-cuenta]');
  if (n) contar(n, Number(n.dataset.cuenta), entra);
  const car = $('carrusel');
  if (car) {
    car.scrollLeft = posicion(car, elegida);
    let reloj;
    car.addEventListener('scroll', () => {
      clearTimeout(reloj);
      reloj = setTimeout(() => {
        if (!car.isConnected) return;
        const centro = car.scrollLeft + car.clientWidth / 2;
        const i = [...car.children].findIndex((x) => x.offsetLeft - car.offsetLeft + x.offsetWidth + 6 > centro);
        if (i >= 0 && i !== elegida) elegirTarjeta(i);
      }, 90);
    }, { passive: true });
  }
}
const cuentas = {};
function contar(n, fin, entra) {
  const inicio = cuentas[vista] || 0; cuentas[vista] = fin;
  if (quieto.matches || (inicio === fin && !entra)) return;
  const t0 = performance.now();
  (function paso(t) {
    const p = Math.min(Math.max(t - t0, 0) / 500, 1);
    n.textContent = dinero(inicio + (fin - inicio) * (1 - (1 - p) ** 3));
    if (p < 1 && n.isConnected) requestAnimationFrame(paso);
  })(t0);
}
function posicion(car, i) { const x = car.children[i]; return x.offsetLeft - car.offsetLeft - (car.clientWidth - x.offsetWidth) / 2; }
function elegirTarjeta(i) {
  elegida = i;
  document.querySelectorAll('.credito').forEach((x, n) => x.classList.toggle('activa', n === i));
  document.querySelectorAll('.puntos i').forEach((x, n) => x.classList.toggle('activo', n === i));
  const d = $('detalle');
  d.innerHTML = detalleTarjeta(activas()[i]);
  d.classList.remove('cambia'); void d.offsetWidth; d.classList.add('cambia');
}
function irA(v) { vista = v; vistos.clear(); sugerencia = 0; guardarCoco(); if (v === 'reportes') mesReporte = mesHoy(); limite = 80; pintar(true); scrollTo(0, 0); }

function chips(nombre, opciones, valor, contenido = (v, t) => esc(t)) {
  return opciones.map(([v, t]) => `<label class="chip"><input type="radio" name="${nombre}" value="${esc(v)}" ${String(v) === String(valor) ? 'checked' : ''}><span>${contenido(v, t)}</span></label>`).join('');
}
const hoja = $('hoja');
function abrir(html, enviar) {
  clearTimeout(hoja.reloj);
  hoja.classList.remove('cerrando');
  hoja.style.transform = '';
  $('hoja-cuerpo').innerHTML = html;
  const f = hoja.querySelector('form');
  if (f && enviar) f.onsubmit = (ev) => { ev.preventDefault(); if (!hoja.classList.contains('cerrando')) enviar(f); };
  if (!hoja.open) hoja.showModal();
  hoja.scrollTop = 0;
  return f;
}
function cerrar() {
  hoja.classList.add('cerrando');
  hoja.reloj = setTimeout(() => { hoja.close(); hoja.classList.remove('cerrando'); hoja.style.transform = ''; }, quieto.matches ? 0 : 240);
}
hoja.addEventListener('click', (e) => { if (e.target === hoja && e.clientY < hoja.getBoundingClientRect().top) cerrar(); });
{
  const asa = hoja.querySelector('.agarradera');
  let y0 = null; let t0 = 0;
  asa.addEventListener('pointerdown', (e) => { y0 = e.clientY; t0 = e.timeStamp; asa.setPointerCapture(e.pointerId); hoja.classList.add('arrastrando'); });
  asa.addEventListener('pointermove', (e) => { if (y0 !== null) hoja.style.transform = `translateY(${Math.max(0, e.clientY - y0)}px)`; });
  const soltar = (e) => {
    if (y0 === null) return;
    const dy = e.clientY - y0; const v = dy / Math.max(1, e.timeStamp - t0); y0 = null;
    hoja.classList.remove('arrastrando');
    if (e.type === 'pointerup' && (dy > 120 || (dy > 20 && v > .5))) cerrar(); else hoja.style.transform = '';
  };
  asa.addEventListener('pointerup', soltar);
  asa.addEventListener('pointercancel', soltar);
}
const valor = (f, n) => f.querySelector(`[name=${n}]:checked`)?.value;
const falla = (f, texto, campo) => { f.querySelector('.error').textContent = texto; if (campo) f.elements[campo].focus(); };
const campoMonto = (nombre, etiqueta, v = '') => `<label class="campo">${etiqueta}<input name="${nombre}" inputmode="decimal" autocomplete="off" placeholder="0.00" value="${v}"></label>`;

function formMovimiento(pre = {}, original = null) {
  const e = { tipo: 'gasto', categoria: '', metodo: 'efectivo', tarjeta: activas()[elegida]?.id || activas()[0]?.id, meses: 1, ...pre };
  const conTarjeta = [...activas(), ...(tarjetaDe(e.metodo)?.archivada ? [tarjetaDe(e.metodo)] : [])];
  const deTarjeta = original?.tipo === 'pagoTarjeta' && tarjetaDe(e.tarjeta)?.archivada ? [...activas(), tarjetaDe(e.tarjeta)] : activas();
  const tipos = [['gasto', 'Gasto'], ['ingreso', 'Ingreso'], ...(deTarjeta.length ? [['pagoTarjeta', 'Pagar tarjeta']] : [])];
  const f = abrir(`<form novalidate><h2>${original ? 'Editar movimiento' : 'Nuevo movimiento'}</h2><div class="toggle">${chips('tipo', tipos, e.tipo)}</div>
    <label class="monto-grande">$<input name="monto" inputmode="decimal" autocomplete="off" placeholder="0.00" aria-label="Monto" value="${e.monto ? e.monto.toFixed(2) : ''}" ${original || pre.monto ? '' : 'autofocus'}></label><div id="variable" style="display:grid;gap:16px"></div>
    <div class="dos"><label class="campo">Fecha<input name="fecha" type="date" value="${e.fecha || aTexto(hoy())}"></label><label class="campo">Nota (opcional)<input name="nota" maxlength="60" enterkeyhint="done" placeholder="Ej. tacos" value="${esc(e.nota)}"></label></div>
    <p class="error" role="alert"></p><div class="botones">${original ? `<button type="button" class="btn-sec peligro" data-accion="borrar" data-id="${esc(original.id)}">Borrar</button>` : '<button type="button" class="btn-sec" data-accion="cerrar">Cancelar</button>'}<button class="btn">Guardar</button></div></form>`, (x) => guardarMovimiento(x, e, original));
  const variable = () => {
    const iconoCat = (v) => ico(v) + esc(v);
    const puntoT = (v, t) => (METODOS[v] ? ico(v === 'debito' ? 'tarjeta' : v) : `<i class="punto ${colorT(tarjetaDe(v))}"></i>`) + esc(t);
    const basicos = Object.entries(METODOS);
    let h = '';
    if (e.tipo === 'pagoTarjeta') {
      if (!METODOS[e.metodo]) e.metodo = 'debito';
      const est = estadoTarjeta(datos, tarjetaDe(e.tarjeta) || deTarjeta[0], hoy()); e.tarjeta = est.t.id;
      const rapidos = [['Lo del corte', est.pendiente], ['Todo el saldo', est.saldoActual]].filter((r, i, l) => r[1] > .005 && (i === 0 || !casiCero(r[1] - l[0][1])));
      h = `<fieldset><legend>¿Qué tarjeta pagas?</legend><div class="chips">${chips('tarjeta', deTarjeta.map((t) => [t.id, t.nombre]), e.tarjeta, puntoT)}</div></fieldset>
        ${rapidos.length ? `<div class="chips">${rapidos.map(([t, m]) => `<button type="button" class="btn-sec chico" data-rapido="${m.toFixed(2)}">${t}: ${dinero(m)}</button>`).join('')}</div>` : ''}
        <fieldset><legend>¿De dónde salió el dinero?</legend><div class="chips">${chips('metodo', basicos, e.metodo, puntoT)}</div></fieldset><p class="nota" style="margin:0">No cuenta como gasto, porque la compra ya se contó. Solo baja lo que debes.</p>`;
    } else {
      const cats = e.tipo === 'gasto' ? Object.keys(CATEGORIAS_GASTO) : CATEGORIAS_INGRESO;
      h = `<fieldset><legend>Categoría</legend><div class="chips">${chips('categoria', cats.map((c) => [c, c]), e.categoria, iconoCat)}</div></fieldset>`;
      const deudas = !original && e.tipo === 'gasto' && e.categoria === 'Préstamos' ? prestamos().filter((x) => x.proximo) : [];
      if (deudas.length) h += `<fieldset><legend>¿Es de alguno de tus préstamos?</legend><div class="chips">${deudas.map((x) => `<button type="button" class="btn-sec chico" data-accion="pagar-prestamo" data-id="${esc(x.p.id)}">${esc(x.p.nombre)}</button>`).join('')}</div></fieldset>`;
      if (e.tipo === 'gasto') h += `<fieldset><legend>¿Con qué pagaste?</legend><div class="chips">${chips('metodo', [...basicos, ...conTarjeta.map((t) => [t.id, t.nombre])], e.metodo, puntoT)}</div></fieldset>
        ${!METODOS[e.metodo] ? `<label class="campo">¿A meses?<select name="meses">${[...new Set([1, 3, 6, 9, 12, 18, 24, e.meses])].sort((a, b) => a - b).map((n) => `<option value="${n}" ${n === e.meses ? 'selected' : ''}>${n === 1 ? 'No, en un solo pago' : `${n} meses`}</option>`).join('')}</select><small id="mensualidad"></small></label><p class="nota" id="efecto" style="margin:0"></p>` : ''}`;
    }
    f.querySelector('#variable').innerHTML = h;
    mensualidad();
  };
  const mensualidad = () => {
    f.elements.monto.style.width = `${Math.max(4, f.elements.monto.value.length) + .7}ch`;
    const s = f.querySelector('#mensualidad'); const m = leerMonto(f.elements.monto.value);
    const nota = f.querySelector('#efecto');
    if (nota) {
      const t = tarjetaDe(e.metodo);
      const est = estadoTarjeta({ ...datos, movimientos: datos.movimientos.filter((x) => x !== original), planes: datos.planes.filter((x) => !original?.planId || x.id !== original.planId) }, t, hoy());
      const debes = est.deuda + (m > 0 ? m : 0); const queda = t.limite - Math.max(debes, 0);
      nota.classList.toggle('alerta', t.limite > 0 && queda < -.005);
      nota.textContent = `${m > 0 ? `Se suma a ${t.nombre}: vas a deber` : `En ${t.nombre} debes`} ${dinero(debes)}.${!t.limite ? '' : queda < -.005 ? ` Te pasas de tu límite por ${dinero(-queda)}.` : ` Te ${m > 0 ? 'quedarían' : 'quedan'} ${dinero(queda)} disponibles.`}`;
    }
    if (s) s.textContent = e.meses > 1 && m > 0 ? `${e.meses} mensualidades de ${dinero(m / e.meses)}` : '';
  };
  f.oninput = (ev) => { if (ev.target.name === 'monto') mensualidad(); };
  f.onchange = (ev) => {
    const { name, value } = ev.target;
    if (name === 'tipo') { e.tipo = value; e.categoria = ''; variable(); } else if (name === 'categoria') { const cambia = [e.categoria, value].includes('Préstamos'); e.categoria = value; if (cambia) { variable(); f.querySelector('[name=categoria]:checked')?.focus({ preventScroll: true }); } }
    else if (name === 'meses') { e.meses = Number(value); mensualidad(); } else if (name === 'metodo' || name === 'tarjeta') {
      e[name] = value;
      if (METODOS[e.metodo]) e.meses = 1;
      variable();
      f.querySelector(`[name=${name}]:checked`)?.focus({ preventScroll: true });
    }
  };
  f.onclick = (ev) => { const b = ev.target.closest('[data-rapido]'); if (b) { f.elements.monto.value = b.dataset.rapido; mensualidad(); } };
  variable();
}
function guardarMovimiento(f, e, original) {
  const monto = leerMonto(f.elements.monto.value);
  if (!(monto > 0)) return falla(f, 'Escribe cuánto fue, por ejemplo 125.50', 'monto');
  if (e.tipo !== 'pagoTarjeta' && !e.categoria) return falla(f, 'Elige una categoría.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(f.elements.fecha.value)) return falla(f, 'Elige la fecha.', 'fecha');
  const h = hoy();
  const m = { id: original?.id ?? Date.now(), tipo: e.tipo, monto, fecha: f.elements.fecha.value, nota: f.elements.nota.value.trim() };
  if (original?.prestamoId && e.tipo === 'gasto' && e.categoria === 'Préstamos') for (const k of ['prestamoId', 'mesesPrestamo', 'descuento']) if (original[k]) m[k] = original[k];
  if (e.tipo === 'pagoTarjeta') Object.assign(m, { tarjeta: e.tarjeta, metodo: e.metodo, categoria: 'Pago tarjeta' });
  else Object.assign(m, { categoria: e.categoria, metodo: e.tipo === 'gasto' ? e.metodo : null });
  const t = tarjetaDe(m.tarjeta || m.metodo);
  const antes = t && estadoTarjeta(datos, t, h);
  if (original?.planId) datos.planes = datos.planes.filter((p) => p.id !== original.planId);
  if (e.tipo === 'gasto' && t && e.meses > 1) {
    m.planId = original?.planId || Date.now() + 1;
    datos.planes.push({ id: m.planId, tarjeta: t.id, movId: m.id, descripcion: m.nota || m.categoria, mensualidad: monto / e.meses, meses: e.meses, previas: 0, primerCorte: aTexto(corteQueCierra(t, deTexto(m.fecha))) });
  }
  datos.movimientos = [...datos.movimientos.filter((x) => x !== original), m];
  const ok = guardar();
  cerrar(); pintar();
  if (!ok) return;
  if (original) toast('Cambios guardados');
  else if (e.tipo === 'pagoTarjeta') {
    const ahora = estadoTarjeta(datos, t, h);
    if (antes.pendiente > 0 && ahora.estado === 'pagado') { confeti(); toast(`¡Pagaste tu corte de ${t.nombre}!`); } else toast(`Pago guardado. Tu saldo es ${dinero(ahora.saldoActual)}`);
  } else toast(e.tipo === 'ingreso' ? 'Ingreso guardado' : t ? `Gasto guardado. Debes ${dinero(estadoTarjeta(datos, t, h).deuda)} en ${t.nombre}` : 'Gasto guardado');
}

function formTarjeta(t) {
  const nueva = !t;
  const alta = deTexto(t?.alta || aTexto(hoy()));
  const inicial = (parte) => datos.movimientos.find((m) => m.tipo === 'saldoInicial' && m.tarjeta === t?.id && m.parte === parte);
  const color = t ? colorT(t) : 'azul';
  const banco = t ? bancoDe(t) || 'Otro' : '';
  let colorTocado = !nueva;
  const dia = (n, texto, v) => `<label class="campo">${texto}<input name="${n}" inputmode="numeric" maxlength="2" autocomplete="off" placeholder="Del 1 al 31" value="${v ?? ''}"></label>`;
  const f = abrir(`<form novalidate><h2>${nueva ? 'Nueva tarjeta' : `Editar ${esc(t.nombre)}`}</h2>
    <label class="campo">¿De qué banco es?<select name="banco"><option value="">Elige el banco</option>${Object.keys(BANCOS).map((b) => `<option ${b === banco ? 'selected' : ''}>${b}</option>`).join('')}</select></label>
    <label class="campo" id="campo-nombre"><span>Nombre para reconocerla (opcional)</span><input name="nombre" maxlength="24" autocomplete="off" placeholder="Ej. La de viajes" value="${t && t.nombre !== banco ? esc(t.nombre) : ''}"></label>
    <div class="dos">${dia('corte', 'Día de corte', t?.corte)}${dia('pago', 'Día límite de pago', t?.pago)}</div><p class="nota" id="ciclo" style="margin:0"></p>
    ${campoMonto('limite', 'Límite de la tarjeta', t?.limite ? t.limite.toFixed(2) : '')}
    <fieldset><legend>Color</legend><div class="chips muestras">${COLORES.map((c) => `<label class="chip"><input type="radio" name="color" value="${c}" aria-label="${c}" ${c === color ? 'checked' : ''}><span class="${c}"></span></label>`).join('')}</div></fieldset>
    <fieldset style="display:grid;gap:12px"><legend>${nueva ? 'Si ya debes algo, ponlo aquí. Las compras a meses se agregan después.' : `Lo que debías al agregarla (${fechaCorta(alta)}), sin compras a meses`}</legend>
      ${campoMonto('saldoCorte', '<span id="et-corte">Pendiente del último corte</span>', inicial('corte')?.monto.toFixed(2) || '')}${campoMonto('saldoPeriodo', '<span id="et-periodo">Gastado después de ese corte</span>', inicial('periodo')?.monto.toFixed(2) || '')}</fieldset>
    <p class="nota" id="queda" style="margin:0" hidden></p><p class="error" role="alert"></p><div class="botones">${nueva ? '<button type="button" class="btn-sec" data-accion="cerrar">Cancelar</button>' : `<button type="button" class="btn-sec peligro" data-accion="quitar-tarjeta" data-id="${esc(t.id)}">Quitar</button>`}<button class="btn">Guardar</button></div></form>`, () => {
    const elegido = f.elements.banco.value;
    if (!elegido) return falla(f, 'Elige de qué banco es.', 'banco');
    const nombre = f.elements.nombre.value.trim() || (elegido === 'Otro' ? '' : elegido);
    const [corte, pago] = ['corte', 'pago'].map((n) => Number(f.elements[n].value));
    if (!nombre) return falla(f, 'Escribe el nombre del banco o de la tarjeta.', 'nombre');
    for (const [n, v] of [['corte', corte], ['pago', pago]]) if (!Number.isInteger(v) || v < 1 || v > 31) return falla(f, `El día de ${n} va del 1 al 31.`, n);
    const montos = {};
    for (const n of ['limite', 'saldoCorte', 'saldoPeriodo']) { montos[n] = f.elements[n].value.trim() ? leerMonto(f.elements[n].value) : 0; if (Number.isNaN(montos[n])) return falla(f, 'Revisa este monto.', n); }
    const previos = { corte: inicial('corte'), periodo: inicial('periodo') };
    const x = { ...t, id: t?.id || `t${Date.now()}`, banco: elegido, nombre, corte, pago, limite: montos.limite, color: valor(f, 'color'), alta: aTexto(alta) };
    datos.tarjetas = nueva ? [...datos.tarjetas, x] : datos.tarjetas.map((y) => (y.id === x.id ? x : y));
    datos.movimientos = datos.movimientos.filter((m) => !(m.tipo === 'saldoInicial' && m.tarjeta === x.id));
    [['corte', montos.saldoCorte, aTexto(ultimoCorte(x, alta).corte), 'Del corte ya cerrado'], ['periodo', montos.saldoPeriodo, x.alta, 'Gastado después del corte']].forEach(([parte, monto, fecha, nota], i) => {
      if (monto > 0) datos.movimientos.push({ id: previos[parte]?.id || Date.now() + i, tipo: 'saldoInicial', parte, tarjeta: x.id, monto, fecha, categoria: 'Saldo inicial', nota });
    });
    elegida = activas().findIndex((y) => y.id === x.id); vista = 'tarjetas';
    const ok = guardar(); cerrar(); pintar(nueva); if (nueva) scrollTo(0, 0); if (ok) toast(nueva ? `${nombre} agregada` : 'Cambios guardados');
  });
  const ciclo = () => {
    const c = Number(f.elements.corte.value); const p = Number(f.elements.pago.value); const bien = [c, p].every((n) => Number.isInteger(n) && n >= 1 && n <= 31);
    $('ciclo').hidden = !bien;
    if (bien) { const u = ultimoCorte({ corte: c, pago: p }, hoy()); $('ciclo').textContent = `Tu último corte fue el ${fechaCorta(u.corte)} y se paga antes del ${fechaCorta(u.limitePago)}.`; }
    const a = bien && ultimoCorte({ corte: c, pago: p }, alta);
    $('et-corte').textContent = a ? `Se paga antes del ${fechaCorta(a.limitePago)} (corte del ${fechaCorta(a.corte)})` : 'Pendiente del último corte';
    $('et-periodo').textContent = a ? `Se paga antes del ${fechaCorta(a.proxPago)} (corte del ${fechaCorta(a.proxCorte)})` : 'Gastado después de ese corte';
  };
  const otrosCargos = t ? estadoTarjeta(datos, t, hoy()).deuda - (inicial('corte')?.monto || 0) - (inicial('periodo')?.monto || 0) : 0;
  const revisar = () => {
    ciclo();
    f.querySelector('#campo-nombre span').textContent = f.elements.banco.value === 'Otro' ? '¿Cómo se llama el banco o la tarjeta?' : 'Nombre para reconocerla (opcional)';
    const [lim, a, b] = ['limite', 'saldoCorte', 'saldoPeriodo'].map((n) => leerMonto(f.elements[n].value) || 0);
    const queda = lim - Math.max(otrosCargos + a + b, 0);
    $('queda').hidden = !lim;
    $('queda').classList.toggle('alerta', queda < -.005);
    $('queda').textContent = queda < -.005 ? `Debes ${dinero(-queda)} más que tu límite.` : `Te quedan ${dinero(queda)} disponibles.`;
  };
  f.oninput = revisar;
  f.onchange = (ev) => {
    if (ev.target.name === 'color') colorTocado = true;
    if (ev.target.name === 'banco' && !colorTocado) f.querySelector(`[name=color][value=${BANCOS[ev.target.value] || 'azul'}]`).checked = true;
    revisar();
  };
  revisar();
}
function formPlan(t) {
  const f = abrir(`<form novalidate><h2>Compra a meses que ya tenías</h2><p class="nota" style="margin:0">Las nuevas se agregan solas al anotar un gasto con ${esc(t.nombre)} a meses.</p>
    <label class="campo">¿Qué compraste?<input name="descripcion" maxlength="40" placeholder="Ej. Audífonos"></label>${campoMonto('mensualidad', 'Mensualidad')}
    <div class="dos"><label class="campo">Total de meses<input name="meses" inputmode="numeric" maxlength="3" placeholder="12"></label><label class="campo">Mensualidades ya cobradas<input name="cobradas" inputmode="numeric" maxlength="3" placeholder="3"></label></div>
    <p class="error" role="alert"></p><div class="botones"><button type="button" class="btn-sec" data-accion="cerrar">Cancelar</button><button class="btn">Guardar</button></div></form>`, () => {
    const descripcion = f.elements.descripcion.value.trim(); const mensualidad = leerMonto(f.elements.mensualidad.value);
    const meses = Number(f.elements.meses.value); const previas = Number(f.elements.cobradas.value);
    if (!descripcion) return falla(f, 'Escribe qué compraste.', 'descripcion');
    if (!(mensualidad > 0)) return falla(f, 'Escribe cuánto pagas al mes.', 'mensualidad');
    if (!Number.isInteger(meses) || meses < 2 || meses > 120) return falla(f, 'El total va de 2 a 120 meses.', 'meses');
    if (!Number.isInteger(previas) || previas < 0 || previas >= meses) return falla(f, 'Las ya cobradas deben ser menos que el total.', 'cobradas');
    const c = ultimoCorte(t, hoy()).corte;
    datos.planes.push({ id: Date.now(), tarjeta: t.id, descripcion, mensualidad, meses, previas, primerCorte: aTexto(new Date(c.getFullYear(), c.getMonth() + 1 - previas, 1)) });
    const ok = guardar(); cerrar(); pintar(); if (ok) toast('Compra a meses agregada');
  });
}
function formPrestamo(p) {
  const f = abrir(`<form novalidate><h2>${p ? `Editar ${esc(p.nombre)}` : 'Nuevo préstamo'}</h2>
    <fieldset><legend>¿De quién es el préstamo?</legend><div class="chips">${chips('clase', Object.entries(CLASES), p?.clase || 'banco', (v, t) => ico(v) + t)}</div></fieldset>
    <label class="campo">Nombre<input name="nombre" maxlength="30" autocomplete="off" placeholder="Ej. Mercado Pago" value="${esc(p?.nombre)}"></label>
    ${campoMonto('total', p ? 'Cantidad total del préstamo' : '¿Cuánto te falta pagar en total?', p ? p.total.toFixed(2) : '')}
    <div class="dos"><label class="campo">¿En cuántos meses?<input name="meses" inputmode="numeric" maxlength="3" autocomplete="off" placeholder="12" value="${p?.meses ?? ''}"></label><label class="campo">${p ? 'Primer pago' : 'Próximo pago'}<input name="inicio" type="date" value="${p?.inicio || aTexto(sumarMeses(hoy(), 1))}"></label></div>
    <p class="nota" id="aprox" style="margin:0" hidden></p><p class="error" role="alert"></p>
    <div class="botones">${p ? `<button type="button" class="btn-sec peligro" data-accion="borrar-prestamo" data-id="${esc(p.id)}">Borrar</button>` : '<button type="button" class="btn-sec" data-accion="cerrar">Cancelar</button>'}<button class="btn">Guardar</button></div></form>`, () => {
    const nombre = f.elements.nombre.value.trim(); const total = leerMonto(f.elements.total.value);
    const meses = Number(f.elements.meses.value); const inicio = f.elements.inicio.value;
    if (!nombre) return falla(f, 'Escribe de quién es el préstamo.', 'nombre');
    if (!(total > 0)) return falla(f, 'Escribe la cantidad total.', 'total');
    if (!Number.isInteger(meses) || meses < 1 || meses > 360) return falla(f, 'Escribe el plazo en meses, de 1 a 360.', 'meses');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(inicio)) return falla(f, 'Elige la fecha del pago.', 'inicio');
    const x = { montos: {}, ...p, id: p?.id ?? Date.now(), direccion: 'debo', clase: valor(f, 'clase'), nombre, total, meses, inicio };
    datos.prestamos = p ? datos.prestamos.map((y) => (y === p ? x : y)) : [...datos.prestamos, x];
    if (!p) abiertos.add(String(x.id));
    vista = 'prestamos';
    const ok = guardar(); cerrar(); pintar(!p); if (!p) scrollTo(0, 0); if (ok) toast(p ? 'Cambios guardados' : 'Préstamo agregado');
  });
  const aprox = () => {
    const t = leerMonto(f.elements.total.value); const n = Number(f.elements.meses.value); const bien = t > 0 && Number.isInteger(n) && n > 0;
    $('aprox').hidden = !bien;
    if (bien) $('aprox').textContent = `Son unos ${dinero(t / n)} al mes. Después puedes cambiar la cantidad de cada mes.`;
  };
  f.oninput = aprox; aprox();
}
function formMonto(p, mes) {
  const x = estadoPrestamo(datos, p, hoy()); const fila = x.filas.find((y) => y.mes === mes);
  const f = abrir(`<form novalidate><h2>${nombreMes(mes)}</h2><p>¿Cuánto te toca pagar a ${esc(p.nombre)} este mes?</p>
    <label class="monto-grande">$<input name="monto" inputmode="decimal" autocomplete="off" placeholder="0.00" aria-label="Monto del mes" value="${fila.estimado ? '' : fila.monto.toFixed(2)}" autofocus></label>
    <p class="nota" style="margin:0">${fila.estimado ? `Estimado: ${dinero(fila.monto)}. ` : ''}Lo que cambies aquí se reparte entre los meses que no has anotado.</p><p class="error" role="alert"></p>
    <button class="btn">Guardar cantidad</button><div class="botones">${fila.estimado ? '' : '<button type="button" class="btn-sec" data-estimado>Usar estimado</button>'}<button type="button" class="btn-sec" data-accion="pagar-prestamo" data-id="${esc(p.id)}" data-mes="${mes}">Ya lo pagué</button></div></form>`, () => {
    const m = leerMonto(f.elements.monto.value);
    if (!(m >= 0)) return falla(f, 'Escribe la cantidad, por ejemplo 850', 'monto');
    p.montos[mes] = m;
    const ok = guardar(); cerrar(); pintar(); if (ok) toast(`${nombreMes(mes)}: ${dinero(m)}`);
  });
  f.onclick = (ev) => { if (ev.target.closest('[data-estimado]')) { delete p.montos[mes]; guardar(); cerrar(); pintar(); } };
}
function formPago(p, elegidos, escrito) {
  const x = estadoPrestamo(datos, p, hoy());
  const sel = new Set(elegidos); let manual = !!escrito; let diferencia = null;
  const f = abrir(`<form novalidate><h2>Pago a ${esc(p.nombre)}</h2>
    <fieldset><legend>¿Qué meses pagas? Elige varios para adelantar.</legend><div class="chips muchos">${x.pendientes.map((m) => `<label class="chip"><input type="checkbox" name="mes" value="${m.mes}" ${sel.has(m.mes) ? 'checked' : ''}><span>${mayuscula(m.fecha.toLocaleDateString('es-MX', { month: 'short', year: '2-digit' }))}</span></label>`).join('')}</div></fieldset>
    ${x.pendientes.length > 1 ? '<button type="button" class="btn-sec chico" data-todos>Elegir todos y liquidar</button>' : ''}
    <label class="monto-grande">$<input name="monto" inputmode="decimal" autocomplete="off" placeholder="0.00" aria-label="Cuánto pagaste" value="${escrito || ''}"></label>
    <div id="dif"></div>
    <fieldset><legend>¿Con qué pagaste?</legend><div class="chips">${chips('metodo', Object.entries(METODOS), 'debito', (v, t) => ico(v === 'debito' ? 'tarjeta' : v) + t)}</div></fieldset>
    <div class="dos"><label class="campo">Fecha<input name="fecha" type="date" value="${aTexto(hoy())}"></label><label class="campo">Nota (opcional)<input name="nota" maxlength="60" enterkeyhint="done"></label></div>
    <p class="error" role="alert"></p><div class="botones"><button type="button" class="btn-sec" data-accion="cerrar">Cancelar</button><button class="btn">Guardar pago</button></div></form>`, () => {
    const monto = leerMonto(f.elements.monto.value); const fecha = f.elements.fecha.value;
    if (!sel.size) return falla(f, 'Elige al menos un mes.');
    if (!(monto > 0)) return falla(f, 'Escribe cuánto pagaste.', 'monto');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return falla(f, 'Elige la fecha.', 'fecha');
    const m = { id: Date.now(), tipo: 'gasto', monto, fecha, nota: f.elements.nota.value.trim(), categoria: 'Préstamos', metodo: valor(f, 'metodo'), prestamoId: p.id, mesesPrestamo: [...sel].sort() };
    if (faltante() > 0 && opcion() === 'descuento') m.descuento = faltante();
    datos.movimientos.push(m);
    const ok = guardar(); const y = estadoPrestamo(datos, p, hoy());
    vista = 'prestamos'; cerrar(); pintar();
    if (!ok) return;
    if (y.terminado) { confeti(); toast(`¡Liquidaste ${p.nombre}!${y.descuento ? ` Te ahorraste ${dinero(y.descuento)}` : ''}`); } else toast(`Pago guardado. Te faltan ${dinero(y.restante)}`);
  });
  const todos = () => sel.size === x.pendientes.length;
  const debido = () => (todos() ? x.restante : centavos(x.pendientes.filter((m) => sel.has(m.mes)).reduce((s, m) => s + m.monto, 0)));
  const faltante = () => { const m = leerMonto(f.elements.monto.value); return m > 0 ? Math.max(centavos(debido() - m), 0) : 0; };
  const opcion = () => diferencia || (todos() ? 'descuento' : 'debo');
  const actualizar = () => {
    const campo = f.elements.monto;
    if (!manual) campo.value = sel.size ? debido().toFixed(2) : '';
    campo.style.width = `${Math.max(4, campo.value.length) + .7}ch`;
    const d = faltante();
    f.querySelector('#dif').innerHTML = d ? `<fieldset><legend>Son ${dinero(d)} menos. ¿Qué pasó con la diferencia?</legend><div class="chips">${chips('diferencia', [['descuento', 'Me la descontaron'], ['debo', 'La sigo debiendo']], opcion())}</div></fieldset>` : '';
  };
  f.oninput = (ev) => { if (ev.target.name === 'monto') { manual = ev.target.value.trim() !== ''; if (manual) actualizar(); } };
  f.onchange = (ev) => {
    const { name, value, checked } = ev.target;
    if (name === 'mes') { if (checked) sel.add(value); else sel.delete(value); actualizar(); } else if (name === 'diferencia') diferencia = value;
  };
  f.onclick = (ev) => { if (ev.target.closest('[data-todos]')) { f.querySelectorAll('[name=mes]').forEach((c) => { c.checked = true; sel.add(c.value); }); actualizar(); } };
  actualizar();
}
function hojaRespaldo() {
  const u = datos.config.ultimoRespaldo;
  abrir(`<form novalidate><h2>Ajustes y respaldo</h2><p>Tus datos viven solo en este teléfono. Descarga un respaldo de vez en cuando y guárdalo en iCloud o Drive.</p>
    <p class="nota" style="margin:0">${u ? `Último respaldo: ${fechaCorta(deTexto(u))}` : 'Todavía no has hecho ningún respaldo.'}</p><button type="button" class="btn" data-accion="respaldar">Descargar respaldo</button>
    <button type="button" class="btn-sec" data-accion="restaurar">Restaurar un respaldo</button><input type="file" id="archivo" accept="application/json,.json" hidden>
    <div class="zona-cero"><p><small>Borra movimientos, tarjetas, préstamos y ahorro para comenzar de nuevo.</small></p><button type="button" class="btn-sec peligro" data-accion="cero">Empezar de cero</button></div></form>`, () => {});
  $('archivo').onchange = async (ev) => {
    const archivo = ev.target.files[0]; ev.target.value = '';
    if (!archivo) return;
    let n = null;
    try { n = JSON.parse(await archivo.text()); } catch { n = null; }
    if (!n || !Array.isArray(n.movimientos)) return toast('Ese archivo no es un respaldo de Coco Finanzas');
    if (!confirm(`Este respaldo tiene ${plural(n.movimientos.length, 'movimiento')}. ¿Reemplazar lo que tienes ahora en la app?`)) return;
    const previo = datos;
    datos = normalizar(n);
    if (guardar()) { elegida = 0; cerrar(); pintar(true); toast('Respaldo restaurado', () => { datos = previo; guardar(); pintar(); }); } else datos = previo;
  };
}

const ACCIONES = {
  nuevo: () => formMovimiento(), cerrar, ajustes: hojaRespaldo,
  consejo: (b) => {
    consejo++;
    const lista = consejos(delMes(mesHoy()), activas().map((t) => estadoTarjeta(datos, t, hoy())));
    $('consejo').textContent = lista[consejo % lista.length];
    b.classList.remove('brinca'); void b.offsetWidth; b.classList.add('brinca');
    clearTimeout(b.reloj); b.reloj = setTimeout(() => b.classList.remove('brinca'), 560);
  },
  categoria: (b) => {
    const d = $('dona'); const cat = b.dataset.cat; const quitar = d.dataset.cat === cat;
    d.dataset.cat = quitar ? '' : cat;
    d.classList.toggle('con-elegida', !quitar);
    d.querySelectorAll('[data-accion]').forEach((x) => x.classList.toggle('elegida', !quitar && x.dataset.cat === cat));
    const boton = [...d.querySelectorAll('[data-monto]')].find((x) => x.dataset.cat === cat);
    d.querySelector('.dona-centro small').textContent = quitar ? 'Gastado este mes' : cat;
    d.querySelector('.dona-centro b').textContent = dinero(Number(quitar ? d.dataset.total : boton.dataset.monto));
  },
  'ver-tarjetas': () => irA('tarjetas'),
  'ver-tarjeta': (b) => { elegida = activas().findIndex((t) => t.id === b.dataset.id); irA('tarjetas'); },
  'nueva-tarjeta': () => formTarjeta(),
  'editar-tarjeta': (b) => formTarjeta(tarjetaDe(b.dataset.id)),
  elegir: (b) => { const car = $('carrusel'); if (Number(b.dataset.i) !== elegida) elegirTarjeta(Number(b.dataset.i)); car.scrollTo({ left: posicion(car, Number(b.dataset.i)), behavior: quieto.matches ? 'auto' : 'smooth' }); },
  pagar: (b) => { const e = estadoTarjeta(datos, tarjetaDe(b.dataset.id), hoy()); formMovimiento({ tipo: 'pagoTarjeta', tarjeta: e.t.id, metodo: 'debito', monto: e.pendiente || Math.max(e.saldoActual, 0) }); },
  'nuevo-plan': (b) => formPlan(tarjetaDe(b.dataset.id)),
  'borrar-plan': (b) => {
    const p = datos.planes.find((x) => String(x.id) === b.dataset.id); const m = datos.movimientos.find((x) => x.planId === p.id);
    if (m) return borrar(m);
    quitar([], [p], 'Compra a meses borrada');
  },
  'quitar-tarjeta': (b) => {
    const t = tarjetaDe(b.dataset.id);
    const usada = datos.planes.some((p) => p.tarjeta === t.id) || datos.movimientos.some((m) => (m.metodo === t.id || m.tarjeta === t.id) && m.tipo !== 'saldoInicial');
    if (!confirm(usada ? `¿Archivar ${t.nombre}? Sus movimientos se quedan en tu historial y la puedes recuperar.` : `¿Quitar ${t.nombre}?`)) return;
    if (usada) t.archivada = true;
    else { datos.tarjetas = datos.tarjetas.filter((x) => x !== t); datos.movimientos = datos.movimientos.filter((m) => m.tarjeta !== t.id); }
    elegida = 0; guardar(); cerrar(); pintar(); toast(usada ? 'Tarjeta archivada' : 'Tarjeta quitada');
  },
  cuadro: (b) => { const n = Number(b.dataset.n); if (datos.ahorro.some((x) => x.n === n)) cocoNiega(n); else { guardarCoco(); hojaCuadro(n); } },
  'quitar-cuadro': (b) => { const x = datos.ahorro.find((y) => y.n === Number(b.dataset.n)); quitarCuadro(x.n); toast(`Quité la tache del ${x.n}`, () => { datos.ahorro.push(x); guardar(); pintar(); }); },
  'otra-sugerencia': () => { sugerencia++; $('sugerencia').outerHTML = panelSugerencia(estadoAhorro(datos, hoy())); $('sugerencia').classList.add('cambia'); },
  salto: (b) => document.querySelector(`.bloque[data-i="${b.dataset.i}"]`).scrollIntoView({ block: 'start', behavior: quieto.matches ? 'auto' : 'smooth' }),
  sonido: (b) => {
    const si = datos.config.sonido === false; datos.config.sonido = si; guardar();
    b.setAttribute('aria-pressed', si); b.innerHTML = `${ico(si ? 'sonido' : 'mudo')}${si ? 'Con sonido' : 'Sin sonido'}`;
    if (si) { prepararAudio(); setTimeout(sonarRayon, 80); }
  },
  'ver-prestamo': (b) => { abiertos.add(b.dataset.id); irA('prestamos'); },
  'nuevo-prestamo': () => formPrestamo(),
  'editar-prestamo': (b) => formPrestamo(prestamoDe(b.dataset.id)),
  'abrir-prestamo': (b) => { const { id } = b.dataset; if (!abiertos.delete(id)) abiertos.add(id); pintar(); },
  'monto-mes': (b) => formMonto(prestamoDe(b.dataset.id), b.dataset.mes),
  'pagar-prestamo': (b) => {
    const p = prestamoDe(b.dataset.id); const campo = b.closest('form')?.elements.monto;
    formPago(p, [b.dataset.mes || estadoPrestamo(datos, p, hoy()).proximo.mes], campo && leerMonto(campo.value) > 0 ? campo.value : '');
  },
  liquidar: (b) => { const p = prestamoDe(b.dataset.id); formPago(p, estadoPrestamo(datos, p, hoy()).pendientes.map((m) => m.mes)); },
  'borrar-prestamo': (b) => {
    const p = prestamoDe(b.dataset.id);
    datos.prestamos = datos.prestamos.filter((x) => x !== p);
    guardar(); cerrar(); pintar();
    toast('Préstamo borrado. Sus pagos siguen en el historial', () => { datos.prestamos.push(p); guardar(); pintar(); });
  },
  cero: () => {
    if (!confirm('¿Borrar todo y empezar de cero? Se quitan tus movimientos, tarjetas, préstamos y ahorro de este teléfono.')) return;
    const previo = datos;
    try { localStorage.setItem(CLAVE_CERO, JSON.stringify(previo)); } catch { return toast('No se pudo: tu teléfono no tiene espacio'); }
    datos = normalizar({ tarjetas: [] }); elegida = 0; vista = 'inicio'; abiertos.clear();
    guardar(); cerrar(); pintar(true); scrollTo(0, 0);
    toast('Listo, todo en ceros', () => { datos = previo; guardar(); pintar(); });
  },
  recuperar: (b) => { const t = tarjetaDe(b.dataset.id); t.archivada = false; elegida = activas().indexOf(t); guardar(); pintar(true); toast(`${t.nombre} está de vuelta`); },
  editar: (b) => {
    const m = datos.movimientos.find((x) => String(x.id) === b.dataset.id);
    if (m.tipo === 'saldoInicial') return tarjetaDe(m.tarjeta) && formTarjeta(tarjetaDe(m.tarjeta));
    formMovimiento({ ...m, metodo: m.metodo || 'efectivo', tarjeta: m.tarjeta, meses: datos.planes.find((p) => p.id === m.planId)?.meses || 1 }, m);
  },
  borrar: (b) => { cerrar(); borrar(datos.movimientos.find((x) => String(x.id) === b.dataset.id)); },
  mes: (b) => { mesReporte = mesMas(mesReporte, Number(b.dataset.n)); pintar(); },
  'ver-mes': (b) => { mesReporte = b.dataset.mes; pintar(); },
  'mas-historial': () => { limite += 80; $('resultados').innerHTML = resultadosHistorial(); },
  respaldar: () => {
    datos.config.ultimoRespaldo = aTexto(hoy()); guardar();
    const url = URL.createObjectURL(new Blob([JSON.stringify(datos, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url; a.download = `coco-finanzas-respaldo-${aTexto(hoy())}.json`;
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    toast('Respaldo listo');
  },
  restaurar: () => $('archivo').click(),
};
function quitar(movs, planes, texto) {
  datos.movimientos = datos.movimientos.filter((m) => !movs.includes(m));
  datos.planes = datos.planes.filter((p) => !planes.includes(p));
  guardar(); pintar();
  toast(texto, () => { datos.movimientos.push(...movs); datos.planes.push(...planes); guardar(); pintar(); });
}
function borrar(m) { quitar([m], datos.planes.filter((p) => p.id === m.planId), 'Movimiento borrado'); }

document.addEventListener('click', (e) => {
  const ir = e.target.closest('[data-ir]');
  if (ir) return irA(ir.dataset.ir);
  const b = e.target.closest('[data-accion]');
  if (b) ACCIONES[b.dataset.accion](b);
});
document.addEventListener('input', (e) => { if (e.target.id === 'buscar') { busqueda = e.target.value; limite = 80; $('resultados').innerHTML = resultadosHistorial(); } });
document.addEventListener('change', (e) => { if (e.target.name === 'filtro') { filtro = e.target.value; limite = 80; $('resultados').innerHTML = resultadosHistorial(); } });
let diaPintado = aTexto(hoy());
document.addEventListener('visibilitychange', () => { if (!document.hidden && diaPintado !== aTexto(hoy())) { diaPintado = aTexto(hoy()); pintar(); } });

document.querySelectorAll('[data-ico]').forEach((x) => { x.innerHTML = ico(x.dataset.ico); });
{
  const s = $('splash');
  const salir = () => { if (s.classList.contains('saliendo')) return; s.classList.add('saliendo'); pintar(true); setTimeout(() => s.remove(), 320); };
  pintar();
  if (sessionStorage.getItem('coco-saludo') || quieto.matches) s.remove();
  else { sessionStorage.setItem('coco-saludo', '1'); s.onclick = salir; setTimeout(salir, 2050); }
}
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
navigator.storage?.persist?.().catch(() => {});
