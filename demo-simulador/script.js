// Demo educativa: esta demo NO envía ni guarda en ningún lado lo que la
// persona escribe. No hay backend, no hay fetch, no hay localStorage con
// credenciales. El único propósito es mostrar, en el momento, las señales
// de alerta de una página de phishing.

const form = document.getElementById('loginForm');
const reveal = document.getElementById('reveal');
const flagList = document.getElementById('flagList');
const resetBtn = document.getElementById('resetDemo');
const forgotLink = document.getElementById('forgotLink');
const createAccount = document.getElementById('createAccount');

const SENALES = [
  'La URL no es la del sitio real: nunca revisaste la barra de direcciones antes de escribir tu contraseña.',
  'El saludo es genérico ("Inicia sesión en ConectaHub"), no usa tu nombre real como lo haría el sitio verdadero.',
  'La página pide tu contraseña fuera de la app o sitio oficial donde normalmente inicias sesión.',
  'No hay forma de verificar quién es el dueño real de esta página: cualquiera pudo haberla creado.',
];

function showReveal() {
  form.hidden = true;
  flagList.innerHTML = '';
  SENALES.forEach(s => {
    const li = document.createElement('li');
    li.textContent = s;
    flagList.append(li);
  });
  reveal.hidden = false;
  // Por seguridad, nunca leemos ni mostramos lo que la persona escribió.
  form.reset();
}

form.addEventListener('submit', e => {
  e.preventDefault();
  showReveal();
});

forgotLink.addEventListener('click', showReveal);
createAccount.addEventListener('click', showReveal);

resetBtn.addEventListener('click', () => {
  reveal.hidden = true;
  form.hidden = false;
});
