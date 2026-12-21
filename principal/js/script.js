const $ = s => document.querySelector(s);
const pw = $('#password'), tg = $('#togglePassword'), msg = $('#message');

// Mostrar / ocultar contraseña (un solo listener)
tg.textContent = '👁️';
tg.addEventListener('click', () => {
  const show = pw.type === 'password';
  pw.type = show ? 'text' : 'password';
  tg.textContent = show ? '🙈' : '👁️';
  tg.setAttribute('aria-label', show ? 'Ocultar contraseña' : 'Mostrar contraseña');
});

// Envío del formulario (prototipo: conectar luego con Laravel + PostgreSQL)
$('#loginForm').addEventListener('submit', e => {
  e.preventDefault();
  const btn = $('.submit');
  btn.disabled = true;
  msg.textContent = 'Verificando credenciales…';
  sessionStorage.setItem('cb_user', $('#username').value.trim());
  setTimeout(() => { location.href = 'dashboard.html'; }, 900);
});
