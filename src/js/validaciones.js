export function limpiarErrores(formulario) {
  const campos = formulario.querySelectorAll('.is-invalid');
  campos.forEach((campo) => campo.classList.remove('is-invalid'));

  const mensajes = formulario.querySelectorAll('.invalid-feedback');
  mensajes.forEach((mensaje) => {
    mensaje.textContent = '';
  });
}

function marcarError(campo, mensaje) {
  if (!campo) return;
  campo.classList.add('is-invalid');
  const contenedorError = document.getElementById(`error-${campo.name}`);
  if (contenedorError) {
    contenedorError.textContent = mensaje;
  }
}

function esCorreoValido(correo) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo);
}

function soloDigitos(valor) {
  return String(valor || '').replace(/\D/g, '');
}

function contieneDosPalabras(valor) {
  return valor.trim().split(/\s+/).filter(Boolean).length >= 2;
}

function normalizarTexto(valor) {
  return String(valor || '').replace(/\s+/g, ' ').trim();
}

export function obtenerDatosFormulario(formulario) {
  const datos = new FormData(formulario);
  return {
    nombre: normalizarTexto(datos.get('nombre')),
    correo: normalizarTexto(datos.get('correo')).toLowerCase(),
    telefono: normalizarTexto(datos.get('telefono')),
    municipio: normalizarTexto(datos.get('municipio')),
    interes: normalizarTexto(datos.get('interes')),
    origen: normalizarTexto(datos.get('origen')) || 'Formulario web',
    comentario: normalizarTexto(datos.get('comentario')),
    consentimiento: datos.get('consentimiento') === 'si'
  };
}

export function validarRegistro(datos, formulario, registrosExistentes = [], idEditando = null) {
  limpiarErrores(formulario);
  let valido = true;

  const campoNombre = formulario.elements.nombre;
  const campoCorreo = formulario.elements.correo;
  const campoTelefono = formulario.elements.telefono;
  const campoMunicipio = formulario.elements.municipio;
  const campoInteres = formulario.elements.interes;
  const campoComentario = formulario.elements.comentario;
  const campoConsentimiento = formulario.elements.consentimiento;

  if (datos.nombre.length < 6 || !contieneDosPalabras(datos.nombre) || /\d/.test(datos.nombre)) {
    marcarError(campoNombre, 'Escribe nombre y apellido, minimo 6 caracteres y sin numeros.');
    valido = false;
  }

  if (!esCorreoValido(datos.correo)) {
    marcarError(campoCorreo, 'Escribe un correo valido. Ejemplo: nombre@correo.com.');
    valido = false;
  }

  const telefonoLimpio = soloDigitos(datos.telefono);
  if (!/^3\d{9}$/.test(telefonoLimpio)) {
    marcarError(campoTelefono, 'El telefono debe tener exactamente 10 digitos y empezar por 3.');
    valido = false;
  }

  if (datos.municipio.length < 3) {
    marcarError(campoMunicipio, 'Escribe el municipio o vereda con minimo 3 caracteres.');
    valido = false;
  }

  if (!datos.interes) {
    marcarError(campoInteres, 'Selecciona un interes principal.');
    valido = false;
  }

  if (datos.comentario.length < 15) {
    marcarError(campoComentario, 'El comentario debe tener minimo 15 caracteres.');
    valido = false;
  }

  if (!datos.consentimiento) {
    marcarError(campoConsentimiento, 'Debes confirmar que revisaste la informacion antes de guardarla.');
    valido = false;
  }

  const duplicadoCorreo = registrosExistentes.some((registro) =>
    registro.correo?.toLowerCase() === datos.correo && String(registro.id) !== String(idEditando)
  );
  if (duplicadoCorreo) {
    marcarError(campoCorreo, 'Este correo ya esta registrado. Usa otro correo o edita el registro existente.');
    valido = false;
  }

  const duplicadoTelefono = registrosExistentes.some((registro) =>
    soloDigitos(registro.telefono) === telefonoLimpio && String(registro.id) !== String(idEditando)
  );
  if (duplicadoTelefono) {
    marcarError(campoTelefono, 'Este telefono ya esta registrado. Revisa la tabla antes de guardar.');
    valido = false;
  }

  return {
    valido,
    datosNormalizados: {
      nombre: datos.nombre,
      correo: datos.correo,
      telefono: telefonoLimpio,
      municipio: datos.municipio,
      interes: datos.interes,
      origen: datos.origen,
      comentario: datos.comentario
    }
  };
}
