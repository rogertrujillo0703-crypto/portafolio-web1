// ==============================================
// Reino Animal: Mamíferos
// Práctica U4 - Selectores en JavaScript (DOM)
// Autor: Roger Trujillo Cortina
// ==============================================

// ---------- Dato curioso del día: getElementById ----------
const datos = [
    "Los mamíferos alimentan a sus crías con leche.",
    "El ornitorrinco es un mamífero que pone huevos.",
    "La ballena azul es el animal más grande que ha existido.",
    "Los murciélagos son los únicos mamíferos que vuelan de verdad."
];
let indiceDato = 0;

function mostrarDatoCurioso() {
    indiceDato = (indiceDato + 1) % datos.length;
    const caja = document.getElementById("datoCurioso");
    caja.textContent = datos[indiceDato];
}

// ---------- Buscador de animales: getElementById + getElementsByClassName + getElementsByTagName ----------
function buscarAnimal() {
    const texto = document.getElementById("buscador").value.toLowerCase();
    const tarjetas = document.getElementsByClassName("tarjeta");

    for (let i = 0; i < tarjetas.length; i++) {
        const nombre = tarjetas[i].getElementsByTagName("h3")[0].textContent.toLowerCase();
        tarjetas[i].classList.toggle("oculta-busqueda", !nombre.includes(texto));
    }
    actualizarContador();
}

// ---------- Tamaño del texto: getElementsByTagName ----------
let tamanoTexto = 16;

function cambiarTamano(cambio) {
    tamanoTexto = tamanoTexto + cambio;
    const parrafos = document.getElementsByTagName("p");

    for (let i = 0; i < parrafos.length; i++) {
        parrafos[i].style.fontSize = tamanoTexto + "px";
    }
}

// ---------- Filtro por hábitat: getElementsByName ----------
function filtrarHabitat() {
    const opciones = document.getElementsByName("habitat");
    let elegido = "todos";

    for (let i = 0; i < opciones.length; i++) {
        if (opciones[i].checked) {
            elegido = opciones[i].value;
        }
    }

    const tarjetas = document.getElementsByClassName("tarjeta");
    for (let i = 0; i < tarjetas.length; i++) {
        const coincide = (elegido === "todos") || (tarjetas[i].dataset.habitat === elegido);
        tarjetas[i].classList.toggle("oculta-habitat", !coincide);
    }
    actualizarContador();
}

// ---------- Contador de animales visibles: querySelectorAll ----------
function actualizarContador() {
    const visibles = document.querySelectorAll(".tarjeta:not(.oculta-busqueda):not(.oculta-habitat)");
    const contador = document.getElementById("contador");
    contador.textContent = "Mostrando " + visibles.length + (visibles.length === 1 ? " animal" : " animales");
}

// ---------- Mostrar u ocultar descripciones: querySelectorAll ----------
function alternarDescripciones() {
    const descripciones = document.querySelectorAll(".tarjeta .dato");
    descripciones.forEach(function (descripcion) {
        descripcion.classList.toggle("oculta-dato");
    });

    const ocultas = document.querySelector(".tarjeta .dato").classList.contains("oculta-dato");
    document.getElementById("btnDatos").textContent = ocultas ? "Mostrar descripciones" : "Ocultar descripciones";
}

// ---------- Formulario de apadrinamiento: querySelector ----------
function apadrinarAnimal(evento) {
    evento.preventDefault();
    const nombre = document.querySelector("#formApadrinar input[name='nombre']").value;
    const animal = document.querySelector("#formApadrinar select").value;
    const mensaje = document.querySelector("#mensajeApadrinar");

    mensaje.textContent = "¡Gracias, " + nombre + "! Ahora eres padrino/madrina de: " + animal + ".";
}

// ---------- Conectar los controles con las funciones ----------
document.getElementById("btnDato").addEventListener("click", mostrarDatoCurioso);
document.getElementById("buscador").addEventListener("input", buscarAnimal);
document.getElementById("btnMenos").addEventListener("click", function () { cambiarTamano(-2); });
document.getElementById("btnMas").addEventListener("click", function () { cambiarTamano(2); });
document.getElementById("btnDatos").addEventListener("click", alternarDescripciones);
document.getElementById("formApadrinar").addEventListener("submit", apadrinarAnimal);

const radios = document.getElementsByName("habitat");
for (let i = 0; i < radios.length; i++) {
    radios[i].addEventListener("change", filtrarHabitat);
}
