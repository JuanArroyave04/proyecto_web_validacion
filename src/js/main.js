import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Swal from 'sweetalert2';
import '../css/styles.css';

import { obtenerRegistros, crearRegistro, actualizarRegistro, eliminarRegistro, probarConexionApi } from './api.js';
import { obtenerDatosFormulario, validarRegistro, limpiarErrores } from './validaciones.js';
import { renderizarRegistros, actualizarTotalRegistros, enfocarPrimerError, cargarDatosEnFormulario, actualizarModoFormulario, anunciarEstado } from './ui.js';
import { renderizarGraficoIntereses } from './charts.js';

const formulario = document.getElementById('formRegistro');
const btnRecargar = document.getElementById('btnRecargar');
const btnLimpiar = document.getElementById('btnLimpiar');
const btnCancelarEdicion = document.getElementById('btnCancelarEdicion');
const btnExportarCsv = document.getElementById('btnExportarCsv');
const btnExportarJson = document.getElementById('btnExportarJson');
const busqueda = document.getElementById('busqueda');
const filtroInteres = document.getElementById('filtroInteres');
const tablaRegistros = document.getElementById('tablaRegistros');

let registrosCache = [];
let registroEditandoId = null;

async function iniciarAplicacion() {
  const conectado = await probarConexionApi();

  if (!conectado) {
    await Swal.fire({
      icon: 'warning',
      title: 'JSON Server no esta activo',
      text: 'Ejecuta npm run start o npm run db para activar la base de datos local.'
    });
  }

  await cargarRegistros();
}

async function cargarRegistros() {
  try {
    registrosCache = await obtenerRegistros();
    aplicarFiltrosYRenderizar();
    actualizarTotalRegistros(registrosCache);
    renderizarGraficoIntereses(registrosCache);
  } catch (error) {
    console.error('Error al cargar registros:', error);
    await Swal.fire({
      icon: 'error',
      title: 'No se pudieron cargar los registros',
      text: 'Revisa que JSON Server este activo en http://localhost:3001.'
    });
  }
}

function aplicarFiltrosYRenderizar() {
  const texto = normalizar(busqueda?.value || '');
  const interes = filtroInteres?.value || '';

  const filtrados = registrosCache.filter((registro) => {
    const coincideTexto = [registro.nombre, registro.correo, registro.telefono, registro.municipio, registro.interes, registro.comentario]
      .some((valor) => normalizar(valor).includes(texto));
    const coincideInteres = !interes || registro.interes === interes;
    return coincideTexto && coincideInteres;
  });

  renderizarRegistros(filtrados);
}

async function manejarEnvioFormulario(evento) {
  evento.preventDefault();

  const datos = obtenerDatosFormulario(formulario);
  const resultado = validarRegistro(datos, formulario, registrosCache, registroEditandoId);

  if (!resultado.valido) {
    enfocarPrimerError(formulario);
    anunciarEstado('El formulario contiene errores pendientes.');
    await Swal.fire({
      icon: 'info',
      title: 'Revisa el formulario',
      text: 'Hay campos que necesitan correccion antes de guardar.'
    });
    return;
  }

  const fechaActual = new Date().toISOString();
  const registroActual = registroEditandoId
    ? registrosCache.find((registro) => String(registro.id) === String(registroEditandoId))
    : null;

  const registro = {
    ...resultado.datosNormalizados,
    fecha: registroActual?.fecha || fechaActual,
    actualizadoEn: registroEditandoId ? fechaActual : null
  };

  try {
    if (registroEditandoId) {
      await actualizarRegistro(registroEditandoId, { ...registro, id: registroEditandoId });
    } else {
      await crearRegistro(registro);
    }

    limpiarFormularioCompleto();
    await cargarRegistros();

    await Swal.fire({
      icon: 'success',
      title: registroEditandoId ? 'Registro actualizado' : 'Registro guardado',
      text: registroEditandoId ? 'La informacion fue actualizada correctamente.' : 'El visitante fue guardado correctamente en JSON Server.'
    });
    registroEditandoId = null;
    actualizarModoFormulario(false);
  } catch (error) {
    console.error('Error al guardar registro:', error);
    await Swal.fire({
      icon: 'error',
      title: 'No se pudo guardar',
      text: 'Revisa la consola y la conexion con JSON Server.'
    });
  }
}

function manejarAccionTabla(evento) {
  const boton = evento.target.closest('button[data-action]');
  if (!boton) return;

  const id = boton.dataset.id;
  const accion = boton.dataset.action;
  const registro = registrosCache.find((item) => String(item.id) === String(id));

  if (!registro) return;

  if (accion === 'editar') {
    registroEditandoId = registro.id;
    cargarDatosEnFormulario(formulario, registro);
    limpiarErrores(formulario);
    actualizarModoFormulario(true);
    document.getElementById('registro')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  if (accion === 'eliminar') {
    confirmarEliminacion(registro);
  }
}

async function confirmarEliminacion(registro) {
  const resultado = await Swal.fire({
    icon: 'warning',
    title: 'Eliminar registro',
    text: `Se eliminara el registro de ${registro.nombre}.`,
    showCancelButton: true,
    confirmButtonText: 'Si, eliminar',
    cancelButtonText: 'Cancelar'
  });

  if (!resultado.isConfirmed) return;

  try {
    await eliminarRegistro(registro.id);
    if (String(registroEditandoId) === String(registro.id)) {
      limpiarFormularioCompleto();
    }
    await cargarRegistros();
    await Swal.fire({
      icon: 'success',
      title: 'Registro eliminado',
      text: 'El registro fue eliminado correctamente.'
    });
  } catch (error) {
    console.error('Error al eliminar registro:', error);
    await Swal.fire({
      icon: 'error',
      title: 'No se pudo eliminar',
      text: 'Revisa la conexion con JSON Server.'
    });
  }
}

function limpiarFormularioCompleto() {
  registroEditandoId = null;
  formulario.reset();
  limpiarErrores(formulario);
  actualizarModoFormulario(false);
  anunciarEstado('Formulario limpio.');
}

function exportarRegistros(formato) {
  if (!registrosCache.length) {
    Swal.fire({ icon: 'info', title: 'Sin datos', text: 'No hay registros para exportar.' });
    return;
  }

  const nombreArchivo = `feria-rural-registros-${new Date().toISOString().slice(0, 10)}`;
  if (formato === 'json') {
    descargarArchivo(`${nombreArchivo}.json`, JSON.stringify(registrosCache, null, 2), 'application/json');
    return;
  }

  const encabezados = ['nombre', 'correo', 'telefono', 'municipio', 'interes', 'origen', 'comentario', 'fecha'];
  const filas = registrosCache.map((registro) => encabezados.map((campo) => csvSeguro(registro[campo])).join(','));
  descargarArchivo(`${nombreArchivo}.csv`, [encabezados.join(','), ...filas].join('\n'), 'text/csv;charset=utf-8');
}

function descargarArchivo(nombre, contenido, tipo) {
  const blob = new Blob([contenido], { type: tipo });
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement('a');
  enlace.href = url;
  enlace.download = nombre;
  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();
  URL.revokeObjectURL(url);
}

function csvSeguro(valor) {
  const texto = String(valor ?? '').replaceAll('"', '""');
  return `"${texto}"`;
}

function normalizar(valor) {
  return String(valor ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
}

formulario?.addEventListener('submit', manejarEnvioFormulario);
btnRecargar?.addEventListener('click', cargarRegistros);
btnLimpiar?.addEventListener('click', limpiarFormularioCompleto);
btnCancelarEdicion?.addEventListener('click', limpiarFormularioCompleto);
btnExportarCsv?.addEventListener('click', () => exportarRegistros('csv'));
btnExportarJson?.addEventListener('click', () => exportarRegistros('json'));
busqueda?.addEventListener('input', aplicarFiltrosYRenderizar);
filtroInteres?.addEventListener('change', aplicarFiltrosYRenderizar);
tablaRegistros?.addEventListener('click', manejarAccionTabla);

document.addEventListener('DOMContentLoaded', iniciarAplicacion);
