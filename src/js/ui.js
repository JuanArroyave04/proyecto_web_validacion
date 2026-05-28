export function renderizarRegistros(registros) {
  const tabla = document.getElementById('tablaRegistros');

  if (!tabla) return;

  if (!Array.isArray(registros) || registros.length === 0) {
    tabla.innerHTML = '<tr><td colspan="7" class="text-center p-4">No hay registros para mostrar.</td></tr>';
    return;
  }

  tabla.innerHTML = registros.map((registro) => {
    const fecha = registro.fecha ? new Date(registro.fecha).toLocaleString('es-CO') : 'Sin fecha';
    return `
      <tr>
        <td><strong>${escaparHtml(registro.nombre)}</strong><br><small class="text-muted">${escaparHtml(registro.origen || 'Formulario web')}</small></td>
        <td>${escaparHtml(registro.correo)}</td>
        <td>${escaparHtml(registro.telefono)}</td>
        <td>${escaparHtml(registro.municipio || 'Sin municipio')}</td>
        <td><span class="badge rounded-pill badge-interest">${escaparHtml(registro.interes)}</span></td>
        <td>${fecha}</td>
        <td>
          <div class="action-buttons" aria-label="Acciones del registro">
            <button type="button" class="btn btn-sm btn-outline-success" data-action="editar" data-id="${registro.id}">Editar</button>
            <button type="button" class="btn btn-sm btn-outline-danger" data-action="eliminar" data-id="${registro.id}">Eliminar</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

export function actualizarTotalRegistros(registros) {
  const total = document.getElementById('totalRegistros');
  if (total) {
    total.textContent = Array.isArray(registros) ? registros.length : 0;
  }
}

export function enfocarPrimerError(formulario) {
  const primerError = formulario.querySelector('.is-invalid');
  if (primerError) {
    primerError.focus();
  }
}

export function cargarDatosEnFormulario(formulario, registro) {
  formulario.elements.nombre.value = registro.nombre || '';
  formulario.elements.correo.value = registro.correo || '';
  formulario.elements.telefono.value = registro.telefono || '';
  formulario.elements.municipio.value = registro.municipio || '';
  formulario.elements.interes.value = registro.interes || '';
  formulario.elements.origen.value = registro.origen || 'Formulario web';
  formulario.elements.comentario.value = registro.comentario || '';
  formulario.elements.consentimiento.checked = true;
}

export function actualizarModoFormulario(editando) {
  const badge = document.getElementById('modoFormulario');
  const btnGuardar = document.getElementById('btnGuardar');
  const btnCancelar = document.getElementById('btnCancelarEdicion');

  if (badge) {
    badge.textContent = editando ? 'Editando registro' : 'Nuevo registro';
    badge.className = editando ? 'badge rounded-pill text-bg-warning' : 'badge rounded-pill text-bg-success';
  }

  if (btnGuardar) {
    btnGuardar.innerHTML = editando
      ? '<i class="bi bi-check2-circle me-2" aria-hidden="true"></i>Actualizar registro'
      : '<i class="bi bi-send me-2" aria-hidden="true"></i>Guardar registro';
  }

  btnCancelar?.classList.toggle('d-none', !editando);
}

export function anunciarEstado(mensaje) {
  const contenedor = document.getElementById('mensajeFormulario');
  if (contenedor) {
    contenedor.textContent = mensaje;
  }
}

function escaparHtml(valor) {
  return String(valor ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}
