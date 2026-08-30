let temaActual = 'claro';
let saludoActual = '';
const botonTema = document.querySelector('#boton-tema');
const saludoElemento = document.querySelector('#saludo');

function cambiarTema() {
document.querySelector('.hero').classList.toggle('modo-oscuro');
document.querySelectorAll('.card').forEach(card => card.classList.toggle('modo-oscuro'));
document.querySelectorAll('.card2').forEach(card2 => card2.classList.toggle('modo-oscuro'));
document.querySelectorAll('.inputFormulario').forEach(input => input.classList.toggle('modo-oscuro'));
document.querySelector('.pagina').classList.toggle('modo-oscuro');
document.querySelector('.cuerpo').classList.toggle('modo-oscuro');
document.querySelector('.contacto').classList.toggle('modo-oscuro');
temaActual = temaActual === 'claro' ? 'oscuro' : 'claro';
botonTema.textContent = temaActual === 'claro' ? '🌙 Modo oscuro' : '☀ Modo claro';
}
botonTema.addEventListener('click', cambiarTema);

function saludar() {
const horaActual = new Date().getHours();
document.getElementById('saludo').textContent = horaActual < 12 ? 'Buenos días' : horaActual < 18 ? 'Buenas tardes' : 'Buenas noches';
}
saludar();
