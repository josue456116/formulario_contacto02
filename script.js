const form = document.getElementById('formularioContacto');
const inputs = {
  nombre: document.getElementById('nombre'),
  email: document.getElementById('email'),
  telefono: document.getElementById('telefono'),
  asunto: document.getElementById('asunto'),
  mensaje: document.getElementById('mensaje'),
};
const errores = {
  nombre: document.getElementById('errorNombre'),
  email: document.getElementById('errorEmail'),
  telefono: document.getElementById('errorTelefono'),
  asunto: document.getElementById('errorAsunto'),
  mensaje: document.getElementById('errorMensaje'),
};

form.addEventListener('submit', function (event) {
  event.preventDefault();

  let valid = true;

  // Limpiar mensajes previos
  Object.values(errores).forEach(e => e.textContent = '');
  Object.values(inputs).forEach(input => {
    input.parentElement.classList.remove('error-border');
  });

  // Validar Nombre
  if (inputs.nombre.value.trim() === '') {
    errores.nombre.textContent = 'El nombre es obligatorio.';
    marcarError(inputs.nombre);
    valid = false;
  }

  // Validar Email
  if (inputs.email.value.trim() === '') {
    errores.email.textContent = 'El correo es obligatorio.';
    marcarError(inputs.email);
    valid = false;
  } else if (!validarEmail(inputs.email.value.trim())) {
    errores.email.textContent = 'El correo no es válido.';
    marcarError(inputs.email);
    valid = false;
  }

  // Teléfono opcional, si hay valor validar formato simple
  if (inputs.telefono.value.trim() !== '') {
    if (!validarTelefono(inputs.telefono.value.trim())) {
      errores.telefono.textContent = 'Número de teléfono no válido.';
      marcarError(inputs.telefono);
      valid = false;
    }
  }

  // Validar asunto
  if (inputs.asunto.value.trim() === '') {
    errores.asunto.textContent = 'El asunto es obligatorio.';
    marcarError(inputs.asunto);
    valid = false;
  }

  // Validar mensaje
  if (inputs.mensaje.value.trim() === '') {
    errores.mensaje.textContent = 'El mensaje es obligatorio.';
    marcarError(inputs.mensaje);
    valid = false;
  }

  if (valid) {
    // Aquí se podría enviar al servidor
    mostrarExito();
    form.reset();
  }
});

function marcarError(input) {
  input.parentElement.classList.add('error-border');
}

function validarEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function validarTelefono(tel) {
  // Valida números con +, espacios, paréntesis y guiones, mínimo 7 dígitos
  const re = /^[\d\s()+-]{7,}$/;
  return re.test(tel);
}

function mostrarExito() {
  const mensajeExito = document.getElementById('mensajeExito');
  mensajeExito.style.display = 'block';
  setTimeout(() => {
    mensajeExito.style.display = 'none';
  }, 5000);
}
