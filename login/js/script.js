
/* ==========================================================
   COMPASS BANK & TRUST
   TICKETS CB - LOGIN CORPORATIVO
   Seguridad y validaciones
   ========================================================== */

const $ = s => document.querySelector(s);

const userInput = $('#username');
const passInput = $('#password');
const toggleBtn = $('#togglePassword');
const loginForm = $('#loginForm');
const message = $('#message');

/* ==========================================================
   CONFIGURACIÓN
   ========================================================== */

const DOMINIO_CORPORATIVO = 'compass-bank.com';

/*
 * Dirección autorizada del login.
 * Ajustar únicamente si cambia la carpeta del proyecto.
 */

const RUTA_LOGIN = '/tickes_cb/login/';

const FORMATO_CORREO =
  /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;


/* ==========================================================
   REGLAS DE CONTRASEÑA
   ========================================================== */

const CLAVE_MIN = 6;

const REGLAS_CLAVE = [
  {
    texto: 'Mínimo ' + CLAVE_MIN + ' caracteres',
    ok: c => c.length >= CLAVE_MIN
  },
  {
    texto: 'Al menos una letra mayúscula',
    ok: c => /\p{Lu}/u.test(c)
  },
  {
    texto: 'Al menos una letra minúscula',
    ok: c => /\p{Ll}/u.test(c)
  },
  {
    texto: 'Al menos un número',
    ok: c => /\d/.test(c)
  },
  {
    texto: 'Al menos un carácter especial (ej.: ! @ # $ % & *)',
    ok: c => /[^\p{L}\d\s]/u.test(c)
  }
];


/* ==========================================================
   ICONOS
   ========================================================== */

const ICONS = {

  warn:
    '<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17.5v.01"/>',

  shield:
    '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M12 8v5M12 16.5v.01"/>',

  check:
    '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/>',

  cross:
    '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',

  info:
    '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.01"/>',

  x:
    '<path d="M6 6l12 12M18 6L6 18"/>',

  eye:
    '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',

  eyeOff:
    '<path d="M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.2M6.6 6.6A17 17 0 0 0 2 12s3.6 7 10 7a9.7 9.7 0 0 0 4.4-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/><path d="M3 3l18 18"/>'

};

const icon = (n, size = 20) =>

  `<svg width="${size}" height="${size}"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true">${ICONS[n]}</svg>`;


/* ==========================================================
   MODAL REUTILIZABLE
   ========================================================== */

let modalAbierto = null;

function mostrarModal({

  titulo,
  texto,
  lista,
  tipo = 'wa',
  icono = 'warn',
  alCerrar

}) {

  if (modalAbierto) return;

  const o = document.createElement('div');

  o.className = 'ov';

  o.innerHTML = `

    <div class="md"
         role="alertdialog"
         aria-modal="true"
         aria-labelledby="mdt"
         aria-describedby="mdd">

      <div class="mh">

        <h3 id="mdt"></h3>

        <button class="ib x"
                type="button"
                aria-label="Cerrar">

          ${icon('x', 18)}

        </button>

      </div>

      <div class="mb">

        <div class="alert" style="--k: var(--${tipo})">

          ${icon(icono)}

          <span id="mdd"></span>

        </div>

      </div>

      <div class="mf">

        <button class="btn go" type="button">
          Entendido
        </button>

      </div>

    </div>

  `;

  o.querySelector('#mdt').textContent = titulo;
  o.querySelector('#mdd').textContent = texto;

  if (lista) {

    const ul = document.createElement('ul');

    ul.className = 'reglas';

    lista.forEach(item => {

      const li = document.createElement('li');

      li.className = item.ok ? 'ok' : 'no';

      li.innerHTML = icon(
        item.ok ? 'check' : 'cross',
        18
      );

      const t = document.createElement('span');

      t.textContent = item.texto;

      li.append(t);

      ul.append(li);

    });

    o.querySelector('.mb').append(ul);

  }

  document.body.append(o);

  modalAbierto = o;

  const cerrar = () => {

    document.removeEventListener(
      'keydown',
      onKey,
      true
    );

    o.classList.add('out');

    setTimeout(() => {

      o.remove();

      modalAbierto = null;

      if (alCerrar) {
        alCerrar();
      }

    }, 200);

  };

  const onKey = e => {

    if (e.key === 'Escape' || e.key === 'Enter') {

      e.preventDefault();

      cerrar();

    }

  };

  document.addEventListener(
    'keydown',
    onKey,
    true
  );

  o.addEventListener('click', e => {

    if (e.target === o) {
      cerrar();
    }

  });

  o.querySelector('.x').onclick = cerrar;

  o.querySelector('.go').onclick = cerrar;

  o.querySelector('.go').focus();

}


/* ==========================================================
   SEGURIDAD DE URL
   ========================================================== */

/*
 * La dirección autorizada es:
 *
 * http://localhost:8080/tickes_cb/login/
 *
 * Cualquier ruta, parámetro o fragmento diferente
 * detectado dentro de esta página se restablece.
 *
 * Esta validación no puede interceptar una navegación
 * completa iniciada desde la barra del navegador.
 */

let advertenciaURLMostrada = false;

function mostrarAdvertenciaURL() {

  if (advertenciaURLMostrada) return;

  advertenciaURLMostrada = true;

  mostrarModal({

    titulo: 'ACCESO RESTRINGIDO',

    texto:
      'Por motivos de seguridad, no se permite modificar la URL de forma manual. La dirección fue restablecida al acceso autorizado de Compass Bank & Trust.',

    tipo: 'er',

    icono: 'shield',

    alCerrar: () => {

      advertenciaURLMostrada = false;

    }

  });

}


function validarURL() {

  /*
   * Permitir apertura local de archivos durante pruebas.
   */

  if (location.protocol === 'file:') {
    return true;
  }

  /*
   * Comparar ruta, parámetros y fragmentos.
   */

  const urlAutorizada =
    location.origin + RUTA_LOGIN;

  const urlActual =
    location.origin +
    location.pathname +
    location.search +
    location.hash;

  if (urlActual === urlAutorizada) {
    return true;
  }

  /*
   * Restablecer dirección autorizada.
   */

  try {

    history.replaceState(
      { pagina: 'login' },
      '',
      RUTA_LOGIN
    );

  } catch (error) {

    console.warn(
      'Error al restablecer URL:',
      error
    );

  }

  /*
   * Mostrar modal de seguridad.
   */

  mostrarAdvertenciaURL();

  return false;

}


/* ==========================================================
   VALIDACIÓN INICIAL Y EVENTOS DE NAVEGACIÓN
   ========================================================== */

validarURL();

window.addEventListener('popstate', validarURL);

window.addEventListener('hashchange', validarURL);

window.addEventListener('pageshow', validarURL);


/* ==========================================================
   CONTROL DE ENLACES INTERNOS
   ========================================================== */

document.addEventListener('click', e => {

  const enlace = e.target.closest('a');

  if (!enlace) return;

  const destino = enlace.getAttribute('href');

  if (!destino || destino === '#') return;

  if (
    enlace.target === '_blank' ||
    enlace.hasAttribute('download')
  ) {
    return;
  }

  let urlDestino;

  try {

    urlDestino = new URL(
      destino,
      location.href
    );

  } catch (error) {

    return;

  }

  if (urlDestino.origin !== location.origin) {
    return;
  }

  const rutaPermitida =
    urlDestino.pathname === RUTA_LOGIN &&
    urlDestino.search === '' &&
    urlDestino.hash === '';

  if (!rutaPermitida) {

    e.preventDefault();

    e.stopPropagation();

    mostrarAdvertenciaURL();

  }

}, true);


/* ==========================================================
   MOSTRAR / OCULTAR CONTRASEÑA
   ========================================================== */

toggleBtn.innerHTML = icon('eye', 18);

toggleBtn.addEventListener('click', () => {

  const mostrar =
    passInput.type === 'password';

  passInput.type =
    mostrar ? 'text' : 'password';

  toggleBtn.innerHTML =
    icon(
      mostrar ? 'eyeOff' : 'eye',
      18
    );

  toggleBtn.setAttribute(
    'aria-label',
    mostrar
      ? 'Ocultar contraseña'
      : 'Mostrar contraseña'
  );

});


/* ==========================================================
   VALIDACIÓN DEL FORMULARIO
   ========================================================== */

loginForm.addEventListener('submit', e => {

  e.preventDefault();

  message.textContent = '';

  const correo = userInput.value.trim();

  /* Correo requerido */

  if (!correo) {

    mostrarModal({

      titulo: 'Correo requerido',

      texto:
        'Introduce tu correo corporativo para continuar.',

      alCerrar: () => userInput.focus()

    });

    return;

  }

  /* Formato del correo */

  if (!FORMATO_CORREO.test(correo)) {

    mostrarModal({

      titulo: 'Correo no válido',

      texto:
        'Introduce una dirección de correo válida, por ejemplo: usuario@' +
        DOMINIO_CORPORATIVO,

      alCerrar: () => userInput.focus()

    });

    return;

  }

  /* Dominio corporativo */

  if (
    correo.split('@')[1].toLowerCase() !==
    DOMINIO_CORPORATIVO
  ) {

    mostrarModal({

      titulo: 'Dominio no permitido',

      texto:
        'Solo se permite el acceso con correo corporativo @' +
        DOMINIO_CORPORATIVO,

      alCerrar: () => userInput.focus()

    });

    return;

  }

  /* Contraseña requerida */

  if (!passInput.value) {

    mostrarModal({

      titulo: 'Contraseña requerida',

      texto:
        'Introduce tu contraseña para continuar.',

      alCerrar: () => passInput.focus()

    });

    return;

  }

  /* Reglas de contraseña */

  const fallos = REGLAS_CLAVE.filter(
    r => !r.ok(passInput.value)
  );

  if (fallos.length) {

    mostrarModal({

      titulo: 'Contraseña no válida',

      texto: 'La contraseña debe cumplir:',

      lista: REGLAS_CLAVE.map(r => ({

        texto: r.texto,

        ok: r.ok(passInput.value)

      })),

      alCerrar: () => passInput.focus()

    });

    return;

  }

  /*
   * PROTOTIPO VISUAL.
   * Aquí se conectará la autenticación Laravel.
   */

  mostrarModal({

    titulo: 'Prototipo visual',

    texto:
      'Prototipo visual: conecta este formulario con tu backend PHP y PostgreSQL.',

    tipo: 'ac',

    icono: 'info'

  });

});


/* ==========================================================
   AVISO DE SEGURIDAD - HERRAMIENTAS DE DESARROLLO
   ========================================================== */

function avisoSeguridad() {

  mostrarModal({

    titulo: 'Acción restringida',

    texto:
      'Por seguridad, las herramientas de desarrollo no están permitidas en este portal.',

    tipo: 'er',

    icono: 'shield'

  });

}


/* Atajos de teclado */

document.addEventListener('keydown', e => {

  const k = e.key.toLowerCase();

  const ctrl = e.ctrlKey || e.metaKey;

  const bloqueada =

    e.key === 'F12' ||

    (
      ctrl &&
      e.shiftKey &&
      ['i', 'j', 'c'].includes(k)
    ) ||

    (
      e.metaKey &&
      e.altKey &&
      ['i', 'j', 'c'].includes(k)
    ) ||

    (
      ctrl &&
      k === 'u'
    );

  if (bloqueada) {

    e.preventDefault();

    e.stopPropagation();

    avisoSeguridad();

  }

}, true);


/* Clic derecho */

document.addEventListener('contextmenu', e => {

  e.preventDefault();

  avisoSeguridad();

}, true);


/* ==========================================================
   RECUPERACIÓN DE CONTRASEÑA
   ========================================================== */

$('#forgotLink').addEventListener('click', e => {

  e.preventDefault();

  mostrarModal({

    titulo: 'Recuperación de acceso',

    texto:
      'Para actualizar tu usuario o solicitar su creación, debes comunicarte con el Departamento de Tecnología.',

    tipo: 'ac',

    icono: 'info'

  });

});


/* ==========================================================
   FIN DEL SCRIPT
   COMPASS BANK & TRUST
   ========================================================== */
