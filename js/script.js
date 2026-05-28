// Botón para cambiar a modo oscuro
const btnTema = document.getElementById("btnTema");

if (localStorage.getItem("tema") === "oscuro") {
  document.body.classList.add("oscuro");
  btnTema.textContent = "☀️";
}

btnTema.addEventListener("click", function() {
  document.body.classList.toggle("oscuro");

  if (document.body.classList.contains("oscuro")) {
    btnTema.textContent = "☀️";
    localStorage.setItem("tema", "oscuro");
  } else {
    btnTema.textContent = "🌙";
    localStorage.setItem("tema", "claro");
  }
});

// Formulario y modal
const formulario = document.getElementById("formulario");
const modal = document.getElementById("modal");
const cerrarModal = document.getElementById("cerrarModal");

emailjs.init("V0SWQCJVjO17mIvJ0");

formulario.addEventListener("submit", function(event) {
  event.preventDefault();

  emailjs.sendForm("service_2bog3bf", "template_tknkzwp", formulario)
    .then(function() {
      modal.style.display = "block";
      formulario.reset();
    }, function(error) {
      alert("Error al enviar el mensaje");
      console.log(error);
    });
});

cerrarModal.addEventListener("click", function() {
  modal.style.display = "none";
});

// Carrusel del banner
const slides = document.querySelectorAll(".slide");
let indice = 0;

function mostrarSlide() {
  slides[indice].classList.remove("activo");

  indice++;

  if (indice >= slides.length) {
    indice = 0;
  }

  slides[indice].classList.add("activo");
}

setInterval(mostrarSlide, 3000);
