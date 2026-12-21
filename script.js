const passwordInput = document.querySelector('#password');
const toggleButton = document.querySelector('#togglePassword');
const loginForm = document.querySelector('#loginForm');
const message = document.querySelector('#message');

// Mostrar / ocultar contraseña
toggleButton.addEventListener('click', () => {
  const show = passwordInput.type === 'password';
  passwordInput.type = show ? 'text' : 'password';
  toggleButton.textContent = show ? '◎' : '◉';
  toggleButton.setAttribute('aria-label', show ? 'Ocultar contraseña' : 'Mostrar contraseña');
});

// Envío del formulario
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  message.textContent = 'Prototipo visual: conecta este formulario con tu backend PHP y PostgreSQL.';
});
const toggle = document.getElementById('togglePassword');
const input = document.getElementById('password'); // ajusta el id a tu input

toggle.addEventListener('click', () => {
  const visible = input.type === 'text';
  input.type = visible ? 'password' : 'text';
  toggle.textContent = visible ? '👁️' : '🙈';
  toggle.setAttribute('aria-label', visible ? 'Mostrar contraseña' : 'Ocultar contraseña');
});