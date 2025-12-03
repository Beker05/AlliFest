// 🎉 --- CUENTA REGRESIVA CON SEGUNDOS --- 🎉

// Fecha y hora exacta del evento (hora Perú)
const eventDate = new Date("December 19, 2025 18:00:00 GMT-5").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = eventDate - now;

  if (distance <= 0) {
    document.querySelector(".countdown h2").textContent = "🎊 ¡La fiesta ya comenzó!";
    document.getElementById("timer").style.display = "none";
    return;
  }

  // Calcular tiempo restante
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Actualizar el HTML
  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
}

// Actualiza cada segundo
setInterval(updateCountdown, 1000);
updateCountdown();

// Cargar mensajes previos del localStorage
document.addEventListener("DOMContentLoaded", () => {
  const mensajesGuardados = JSON.parse(localStorage.getItem("mensajesAllison")) || [];
  mensajesGuardados.forEach((m) => mostrarMensaje(m.nombre, m.mensaje));
});

// Función para mostrar mensaje en pantalla
function mostrarMensaje(nombre, mensaje) {
  const div = document.createElement("div");
  div.classList.add("mensaje-item");
  div.innerHTML = `<strong>${nombre}:</strong> <p>${mensaje}</p>`;
  mensajesList.prepend(div);
}

// Enviar mensaje
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = document.getElementById("nombre").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();

  if (nombre && mensaje) {
    mostrarMensaje(nombre, mensaje);

    // Guardar en localStorage
    const mensajesPrevios = JSON.parse(localStorage.getItem("mensajesAllison")) || [];
    mensajesPrevios.push({ nombre, mensaje });
    localStorage.setItem("mensajesAllison", JSON.stringify(mensajesPrevios));

    form.reset();
  }
});

// ✨ --- EFECTO SUAVE AL HACER SCROLL ---
const sections = document.querySelectorAll("section");
window.addEventListener("scroll", () => {
  sections.forEach((sec) => {
    const top = window.scrollY;
    const offset = sec.offsetTop - 500;
    const height = sec.offsetHeight;
    if (top >= offset && top < offset + height) {
      sec.classList.add("visible");
    }
  });
});

function playSong() {
  const song = document.getElementById("cancion");
  song.play();
}


