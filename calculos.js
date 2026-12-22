const DIA_MS = 86400000;
const pad = (n) => String(n).padStart(2, '0');
const aTexto = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const deTexto = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d || 1); };
const hoy = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const sumarDias = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const diaDelMes = (y, m, dia) => new Date(y, m, Math.min(dia, new Date(y, m + 1, 0).getDate()));
const sumarMeses = (d, n) => diaDelMes(d.getFullYear(), d.getMonth() + n, d.getDate());
const mesMas = (mes, n) => { const d = deTexto(mes); return aTexto(new Date(d.getFullYear(), d.getMonth() + n, 1)).slice(0, 7); };
const suma = (lista) => lista.reduce((s, m) => s + m.monto, 0);
const casiCero = (n) => Math.abs(n) < 0.005;

function leerMonto(texto) {
  let t = String(texto).replace(/[$\s]/g, '');
  if (/^\d+,\d{1,2}$/.test(t)) t = t.replace(',', '.');
  if (!/^(\d{1,3}(,\d{3})+|\d+)?(\.\d{0,2})?$/.test(t) || !/\d/.test(t)) return NaN;
  return Number(t.replaceAll(',', ''));
}

function ultimoCorte(t, ref) {
  let y = ref.getFullYear();
  let m = ref.getMonth();
  if (ref <= diaDelMes(y, m, t.corte)) m -= 1;
  const corte = diaDelMes(y, m, t.corte);
  const limitePago = diaDelMes(y, m + (t.pago > t.corte ? 0 : 1), t.pago);
  return { corte, limitePago, proxCorte: diaDelMes(y, m + 1, t.corte), proxPago: diaDelMes(y, m + (t.pago > t.corte ? 1 : 2), t.pago) };
}
function corteQueCierra(t, d) {
  const este = diaDelMes(d.getFullYear(), d.getMonth(), t.corte);
  return d <= este ? este : diaDelMes(d.getFullYear(), d.getMonth() + 1, t.corte);
}
function corteDeCuota(plan, t, k) {
  const d = deTexto(plan.primerCorte);
  return diaDelMes(d.getFullYear(), d.getMonth() + k, t.corte);
}
function estadoPlan(plan, t, corte) {
  let cobradas = plan.previas;
  while (cobradas < plan.meses && corteDeCuota(plan, t, cobradas) <= corte) cobradas++;
  const faltan = plan.meses - cobradas;
  return {
    cobradas, faltan, terminado: faltan <= 0,
    cargado: (cobradas - plan.previas) * plan.mensualidad,
    restante: faltan * plan.mensualidad,
    proxima: faltan > 0 ? corteDeCuota(plan, t, cobradas) : null,
    avance: cobradas / plan.meses,
  };
}
function estadoTarjeta(datos, t, h) {
  const ciclo = ultimoCorte(t, h);
  const C = aTexto(ciclo.corte);
  const cargos = datos.movimientos.filter((m) =>
    (m.tipo === 'gasto' && m.metodo === t.id && !m.planId) || (m.tipo === 'saldoInicial' && m.tarjeta === t.id));
  const pagos = datos.movimientos.filter((m) => m.tipo === 'pagoTarjeta' && m.tarjeta === t.id);
  const planes = datos.planes.filter((p) => p.tarjeta === t.id).map((p) => ({ p, s: estadoPlan(p, t, ciclo.corte) }));
  const cuotas = planes.reduce((s, x) => s + x.s.cargado, 0);
  const saldoAlCorte = Math.max(suma(cargos.filter((m) => m.fecha <= C)) + cuotas - suma(pagos.filter((m) => m.fecha <= C)), 0);
  const pagado = suma(pagos.filter((m) => m.fecha > C));
  const pendiente = Math.max(saldoAlCorte - pagado, 0);
  const saldoActual = suma(cargos) + cuotas - suma(pagos);
  const aMeses = planes.reduce((s, x) => s + x.s.restante, 0);
  const cuotaProxima = planes.reduce((s, x) => s + (x.s.proxima && aTexto(x.s.proxima) === aTexto(ciclo.proxCorte) ? x.p.mensualidad : 0), 0);
  const deuda = saldoActual + aMeses;
  const dias = Math.round((ciclo.limitePago - h) / DIA_MS);
  const estado = casiCero(saldoAlCorte) ? 'nada' : casiCero(pendiente) ? 'pagado' : dias < 0 ? 'vencido' : 'pendiente';
  return {
    ...ciclo, t, planes, saldoAlCorte, pagado, pendiente, saldoActual, aMeses, deuda, cuotaProxima, dias, estado,
    proximo: Math.max(saldoActual - pendiente + cuotaProxima, 0),
    disponible: t.limite ? t.limite - Math.max(deuda, 0) : 0,
    uso: t.limite ? Math.max(deuda, 0) / t.limite : 0,
  };
}

const centavos = (n) => Math.round(n * 100) / 100;
function estadoPrestamo(datos, p, h) {
  const pagos = datos.movimientos.filter((m) => m.tipo === 'gasto' && m.prestamoId === p.id);
  const pagado = centavos((p.abonado || 0) + suma(pagos));
  const descuento = centavos(pagos.reduce((s, m) => s + (m.descuento || 0), 0));
  const restante = Math.max(centavos(p.total - pagado - descuento), 0);
  const terminado = restante === 0;
  const inicio = deTexto(p.inicio);
  const filas = [];
  const agregar = () => {
    const fecha = diaDelMes(inicio.getFullYear(), inicio.getMonth() + filas.length, inicio.getDate());
    const mes = aTexto(fecha).slice(0, 7);
    const suyos = pagos.filter((m) => (m.mesesPrestamo || []).includes(mes));
    filas.push({ fecha, mes, pagos: suyos, atrasado: !suyos.length && fecha < h });
  };
  while (filas.length < p.meses) agregar();
  while (!terminado && !filas.some((f) => !f.pagos.length)) agregar();
  const pendientes = terminado ? [] : filas.filter((f) => !f.pagos.length);
  const libres = pendientes.filter((f) => p.montos[f.mes] === undefined);
  let porRepartir = Math.max(centavos(restante - pendientes.reduce((s, f) => s + (p.montos[f.mes] || 0), 0)), 0);
  const sinRepartir = libres.length ? 0 : porRepartir;
  libres.forEach((f, i) => { f.estimado = true; f.monto = centavos(porRepartir / (libres.length - i)); porRepartir = centavos(porRepartir - f.monto); });
  pendientes.forEach((f) => { if (!f.estimado) f.monto = p.montos[f.mes]; });
  return {
    p, pagado, descuento, restante, terminado, pendientes, sinRepartir, proximo: pendientes[0] || null,
    filas: terminado ? filas.filter((f) => f.pagos.length) : filas,
    atrasado: pendientes.some((f) => f.atrasado),
    avance: Math.min((pagado + descuento) / p.total, 1),
  };
}

function normalizar(d) {
  d = d && typeof d === 'object' ? d : {};
  const lista = (v) => (Array.isArray(v) ? v : []);
  const fecha = (f) => /^\d{4}-\d{2}-\d{2}$/.test(f);
  d.movimientos = lista(d.movimientos).filter((m) => m && Number.isFinite(m.monto) && fecha(m.fecha));
  d.planes = lista(d.planes).filter((p) => p && Number.isFinite(p.mensualidad) && p.meses > 0 && p.meses <= 120 && fecha(p.primerCorte));
  d.prestamos = lista(d.prestamos).map((p) => {
    if (!p || p.total !== undefined || !(p.mensualidad > 0)) return p;
    d.movimientos.filter((m) => m.prestamoId === p.id && !m.mesesPrestamo).sort((a, b) => a.fecha.localeCompare(b.fecha))
      .forEach((m, i) => { if (fecha(p.inicio)) m.mesesPrestamo = [mesMas(p.inicio.slice(0, 7), (p.previos || 0) + i)]; });
    const previos = Math.min(p.previos || 0, p.meses - 1);
    return { id: p.id, direccion: p.direccion, clase: p.clase === 'persona' ? 'persona' : 'banco', nombre: p.persona, total: p.mensualidad * p.meses, meses: p.meses - previos, abonado: previos * p.mensualidad, inicio: fecha(p.inicio) ? aTexto(sumarMeses(deTexto(p.inicio), previos)) : p.inicio, montos: {} };
  }).filter((p) => p && p.total > 0 && p.meses > 0 && p.meses <= 360 && fecha(p.inicio))
    .map((p) => ({ ...p, montos: Object.fromEntries(Object.entries(p.montos || {}).filter(([, v]) => Number.isFinite(v) && v >= 0)) }));
  d.config = d.config || {};
  if (!Array.isArray(d.tarjetas)) {
    d.tarjetas = [];
    const usaNu = d.config.nu || d.planes.some((p) => p.tarjeta === 'nu') || d.movimientos.some((m) => m.metodo === 'nu' || m.tarjeta === 'nu');
    if (usaNu) {
      const inicial = (parte) => d.movimientos.find((m) => m.tipo === 'saldoInicial' && m.tarjeta === 'nu' && m.parte === parte);
      const alta = inicial('periodo') ? inicial('periodo').fecha : inicial('corte') ? aTexto(sumarDias(deTexto(inicial('corte').fecha), 1)) : aTexto(hoy());
      d.tarjetas.push({ id: 'nu', nombre: 'Nu', corte: 10, pago: 20, limite: (d.config.nu || {}).limite || 0, color: 'morado', alta });
    }
  }
  const dia = (n) => Math.min(31, Math.max(1, Math.round(Number(n)) || 1));
  d.tarjetas = d.tarjetas.filter((t) => t && t.id).map((t) => ({
    ...t, id: String(t.id), nombre: String(t.nombre || 'Tarjeta'), corte: dia(t.corte), pago: dia(t.pago), limite: Number(t.limite) || 0,
    alta: fecha(t.alta) ? t.alta : aTexto(hoy()),
  }));
  return d;
}

if (typeof module !== 'undefined') {
  module.exports = { aTexto, deTexto, leerMonto, ultimoCorte, corteQueCierra, estadoPlan, estadoTarjeta, estadoPrestamo, normalizar, sumarDias };
}
