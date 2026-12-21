/* ===== Compass Bank · Login ===== */
const $ = s => document.querySelector(s);
const userInput = $('#username');
const passInput = $('#password');
const toggleBtn = $('#togglePassword');
const loginForm = $('#loginForm');
const message   = $('#message');

/* ---------- Correo corporativo ---------- */
const DOMINIO_CORPORATIVO = 'compass-bank.com';
const FORMATO_CORREO = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

/* ---------- Iconos (mismo estilo de trazo del dashboard) ---------- */
const ICONS = {
  warn:   '<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17.5v.01"/>',
  shield: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M12 8v5M12 16.5v.01"/>',
  info:   '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.01"/>',
  x:      '<path d="M6 6l12 12M18 6L6 18"/>',
  eye:    '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff: '<path d="M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.2M6.6 6.6A17 17 0 0 0 2 12s3.6 7 10 7a9.7 9.7 0 0 0 4.4-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/><path d="M3 3l18 18"/>'
};
const icon = (n, size = 20) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" ` +
  `stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;

/* ---------- Modal reutilizable ---------- */
let modalAbierto = null;

function mostrarModal({ titulo, texto, tipo = 'wa', icono = 'warn', alCerrar }) {
  if (modalAbierto) return;            // evita apilar varios modales

  const o = document.createElement('div');
  o.className = 'ov';
  o.innerHTML = `
    <div class="md" role="alertdialog" aria-modal="true" aria-labelledby="mdt" aria-describedby="mdd">
      <div class="mh">
        <h3 id="mdt"></h3>
        <button class="ib x" type="button" aria-label="Cerrar">${icon('x', 18)}</button>
      </div>
      <div class="mb">
        <div class="alert" style="--k: var(--${tipo})">${icon(icono)}<span id="mdd"></span></div>
      </div>
      <div class="mf">
        <button class="btn go" type="button">Entendido</button>
      </div>
    </div>`;
  o.querySelector('#mdt').textContent = titulo;   // textContent: sin riesgo de inyección
  o.querySelector('#mdd').textContent = texto;
  document.body.append(o);
  modalAbierto = o;

  const cerrar = () => {
    document.removeEventListener('keydown', onKey, true);
    o.classList.add('out');
    setTimeout(() => {
      o.remove();
      modalAbierto = null;
      if (alCerrar) alCerrar();
    }, 200);
  };
  const onKey = e => {
    if (e.key === 'Escape' || e.key === 'Enter') { e.preventDefault(); cerrar(); }
  };

  document.addEventListener('keydown', onKey, true);
  o.addEventListener('click', e => { if (e.target === o) cerrar(); });
  o.querySelector('.x').onclick = cerrar;
  o.querySelector('.go').onclick = cerrar;
  o.querySelector('.go').focus();
}

/* ---------- Mostrar / ocultar contraseña ---------- */
toggleBtn.innerHTML = icon('eye', 18);
toggleBtn.addEventListener('click', () => {
  const mostrar = passInput.type === 'password';
  passInput.type = mostrar ? 'text' : 'password';
  toggleBtn.innerHTML = icon(mostrar ? 'eyeOff' : 'eye', 18);
  toggleBtn.setAttribute('aria-label', mostrar ? 'Ocultar contraseña' : 'Mostrar contraseña');
});

/* ---------- Validación del formulario ---------- */
loginForm.addEventListener('submit', e => {
  e.preventDefault();
  message.textContent = '';

  const correo = userInput.value.trim();

  if (!correo) {
    mostrarModal({
      titulo: 'Correo requerido',
      texto: 'Introduce tu correo corporativo para continuar.',
      alCerrar: () => userInput.focus()
    });
    return;
  }

  if (!FORMATO_CORREO.test(correo)) {
    mostrarModal({
      titulo: 'Correo no válido',
      texto: 'Introduce una dirección de correo válida, por ejemplo: usuario@' + DOMINIO_CORPORATIVO,
      alCerrar: () => userInput.focus()
    });
    return;
  }

  if (correo.split('@')[1].toLowerCase() !== DOMINIO_CORPORATIVO) {
    mostrarModal({
      titulo: 'Dominio no permitido',
      texto: 'Solo se permite el acceso con correo corporativo @' + DOMINIO_CORPORATIVO,
      alCerrar: () => userInput.focus()
    });
    return;
  }

  if (!passInput.value) {
    mostrarModal({
      titulo: 'Contraseña requerida',
      texto: 'Introduce tu contraseña para continuar.',
      alCerrar: () => passInput.focus()
    });
    return;
  }

  // Prototipo: aquí se conectará con Laravel + PostgreSQL
  mostrarModal({
    titulo: 'Prototipo visual',
    texto: 'Prototipo visual: conecta este formulario con tu backend PHP y PostgreSQL.',
    tipo: 'ac',
    icono: 'info'
  });
});

/* ---------- Aviso de seguridad (F12 / inspector) ---------- */
function avisoSeguridad() {
  mostrarModal({
    titulo: 'Acción restringida',
    texto: 'Por seguridad, las herramientas de desarrollo no están permitidas en este portal.',
    tipo: 'er',
    icono: 'shield'
  });
}

document.addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  const ctrl = e.ctrlKey || e.metaKey;
  const bloqueada =
    e.key === 'F12' ||                                        // F12
    (ctrl && e.shiftKey && ['i', 'j', 'c'].includes(k)) ||    // Ctrl+Shift+I / J / C
    (e.metaKey && e.altKey && ['i', 'j', 'c'].includes(k)) || // Cmd+Opt+I / J / C (Mac)
    (ctrl && k === 'u');                                      // Ctrl+U (ver código fuente)

  if (bloqueada) {
    e.preventDefault();
    e.stopPropagation();
    avisoSeguridad();
  }
}, true);

// Clic derecho (menú "Inspeccionar")
document.addEventListener('contextmenu', e => {
  e.preventDefault();
  avisoSeguridad();
});

/* ---------- ¿Olvidaste tu contraseña? ---------- */
$('#forgotLink').addEventListener('click', e => {
  e.preventDefault();
  mostrarModal({
    titulo: 'Recuperación de acceso',
    texto: 'Para actualizar tu usuario o solicitar su creación, debes comunicarte con el Departamento de Tecnología.',
    tipo: 'ac',
    icono: 'info'
  });
});

/* ---------- Validación de la URL ---------- */
// La URL válida del portal no lleva parámetros (?x=1) ni fragmentos (#algo).
// Si se detectan, se limpia la dirección y se muestra una advertencia.
function validarURL() {
  if (!location.search && !location.hash) return;

  history.replaceState(null, '', location.pathname);   // deja la URL limpia
  mostrarModal({
    titulo: 'Advertencia de seguridad',
    texto: 'Se detectó una modificación manual de la dirección (URL). Por seguridad, no se permite alterar la URL de este portal.',
    tipo: 'wa',
    icono: 'warn'
  });
}

validarURL();                                  // al cargar la página (ej.: ?usuario=admin)
window.addEventListener('hashchange', validarURL);   // al editar el #fragmento sin recargar
window.addEventListener('popstate', validarURL);     // al navegar atrás/adelante
