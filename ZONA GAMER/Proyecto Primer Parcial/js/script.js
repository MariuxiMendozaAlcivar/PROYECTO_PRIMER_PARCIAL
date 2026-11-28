/* =================================
   FORMULARIO DE CONTACTO
================================= */

// Seleccionar elementos del formulario

const formulario = document.querySelector("#formulario");
const nombre = document.querySelector("#nombre");
const email = document.querySelector("#email");
const telefono = document.querySelector("#telefono");
const mensaje = document.querySelector("#mensaje");
const mensajeFormulario = document.querySelector("#mensajeFormulario");

// Objeto para almacenar los datos

const datos = {
  nombre: "",
  email: "",
  telefono: "",
  mensaje: "",
};

// Leer los datos escritos por el usuario

if (formulario) {
  nombre.addEventListener("input", leerTexto);
  email.addEventListener("input", leerTexto);
  telefono.addEventListener("input", leerTexto);
  mensaje.addEventListener("input", leerTexto);

  function leerTexto(e) {
    datos[e.target.name] = e.target.value;

    console.log(datos);
  }

  // Validar y enviar el formulario

  formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    const { nombre, email, telefono, mensaje } = datos;

    if (
      nombre.trim() === "" ||
      email.trim() === "" ||
      telefono.trim() === "" ||
      mensaje.trim() === ""
    ) {
      mostrarMensaje("Todos los campos son obligatorios.", "error");
      return;
    }

    // Comprobar que el correo tenga un formato válido

    const expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!expresionCorreo.test(email)) {
      mostrarMensaje("Ingresa un correo electrónico válido.", "error");
      return;
    }

    // Comprobar que el teléfono tenga al menos 7 dígitos

    const numeroTelefono = telefono.replace(/\D/g, "");

    if (numeroTelefono.length < 7) {
      mostrarMensaje("Ingresa un número de teléfono válido.", "error");
      return;
    }

    console.log("Enviando formulario...");
    console.log(datos);

    mostrarMensaje("¡Formulario enviado correctamente!", "correcto");

    formulario.reset();

    datos.nombre = "";
    datos.email = "";
    datos.telefono = "";
    datos.mensaje = "";
  });

  // Mostrar mensajes en el párrafo existente

  function mostrarMensaje(texto, tipo) {
    mensajeFormulario.textContent = texto;

    mensajeFormulario.classList.remove("correcto", "error");

    mensajeFormulario.classList.add(tipo);
  }
}

/* =================================
   GALERIA INTERACTIVA ZONA GAMER
================================= */

// Categorias de videojuegos

const juegos = [
  {
    imagen: "images/juegos1.jpg",
    titulo: "Juegos de aventura",
    descripcion: "Explora mundos increíbles y vive nuevas historias.",
  },

  {
    imagen: "images/juego2.jpg",
    titulo: "Juegos de acción",
    descripcion: "Demuestra tus habilidades y supera grandes desafíos.",
  },

  {
    imagen: "images/juego3.jpg",
    titulo: "Juegos deportivos",
    descripcion: "Disfruta del fútbol, las carreras y la competencia.",
  },
];

// Seleccionar elementos HTML

const imagenJuego = document.getElementById("imagenJuego");
const tituloJuego = document.getElementById("tituloJuego");
const descripcionJuego = document.getElementById("descripcionJuego");

const botonAnterior = document.getElementById("anterior");
const botonSiguiente = document.getElementById("siguiente");

const contadorGaleria = document.getElementById("contadorGaleria");

// Posicion inicial

let indiceActual = 0;

// Funcion para mostrar las categorias

function mostrarJuego() {
  if (!imagenJuego || !tituloJuego || !descripcionJuego || !contadorGaleria) {
    return;
  }

  imagenJuego.src = juegos[indiceActual].imagen;

  imagenJuego.alt = juegos[indiceActual].titulo;

  tituloJuego.textContent = juegos[indiceActual].titulo;

  descripcionJuego.textContent = juegos[indiceActual].descripcion;

  contadorGaleria.textContent =
    indiceActual + 1 + " de " + juegos.length + " categorías";
}

// Boton siguiente

if (botonSiguiente) {
  botonSiguiente.addEventListener("click", function () {
    indiceActual++;

    if (indiceActual >= juegos.length) {
      indiceActual = 0;
    }

    mostrarJuego();
  });
}

// Boton anterior

if (botonAnterior) {
  botonAnterior.addEventListener("click", function () {
    indiceActual--;

    if (indiceActual < 0) {
      indiceActual = juegos.length - 1;
    }

    mostrarJuego();
  });
}

// Mostrar primera categoria

mostrarJuego();
