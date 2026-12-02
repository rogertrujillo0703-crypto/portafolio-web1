// ============================================================
// 1. getElementById: elementos únicos de la página
// ============================================================
const marca = document.getElementById("marca");
const buscador = document.getElementById("buscador");
const btnLimpiar = document.getElementById("btnLimpiar");
const ordenSelect = document.getElementById("orden");
const contador = document.getElementById("contador");
const sinResultados = document.getElementById("sinResultados");
const catalogo = document.getElementById("catalogo");
console.log("1) ById, marca:", marca);

// ============================================================
// 2. getElementsByClassName: tarjetas y botones de filtro
// ============================================================
const autos = document.getElementsByClassName("auto");
const filtros = document.getElementsByClassName("filtro");
console.log("2) ByClassName, autos:", autos.length, "filtros:", filtros.length);

// ============================================================
// 3. getElementsByTagName: nombres (h3) e imágenes (img)
// ============================================================
const nombres = document.getElementsByTagName("h3");
const imagenes = document.getElementsByTagName("img");
console.log("3) ByTagName, cantidad de h3:", nombres.length);
console.log("3) ByTagName, cantidad de img:", imagenes.length);

// ============================================================
// 4. getElementsByName: checkbox de marcas y radios de color
// ============================================================
const marcasCheck = document.getElementsByName("marca");
const colores = document.getElementsByName("color");
console.log("4) ByName, marcas:", marcasCheck.length, "colores:", colores.length);

// Tipo seleccionado actualmente en los botones
let tipoActual = "todos";

// ------------------------------------------------------------
// Imagen de reemplazo si un link falla
// ------------------------------------------------------------
const imagenReemplazo =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400">' +
    '<rect width="100%" height="100%" fill="#1a1a1a"/>' +
    '<text x="50%" y="50%" fill="#d90429" font-size="28" font-family="Arial" ' +
    'text-anchor="middle">Imagen no disponible</text></svg>'
  );

for (let i = 0; i < imagenes.length; i++) {
  imagenes[i].onerror = function () {
    this.onerror = null; // evita un bucle infinito
    this.src = imagenReemplazo;
  };
}

// ------------------------------------------------------------
// Devuelve un arreglo con las marcas marcadas en los checkbox
// ------------------------------------------------------------
function marcasSeleccionadas() {
  const lista = [];
  for (let i = 0; i < marcasCheck.length; i++) {
    if (marcasCheck[i].checked) {
      lista.push(marcasCheck[i].value.toLowerCase());
    }
  }
  return lista;
}

// ------------------------------------------------------------
// Función principal: junta buscador + tipo + marcas
// ------------------------------------------------------------
function aplicarFiltros() {
  const texto = buscador.value.toLowerCase().trim();
  const marcasOk = marcasSeleccionadas();
  let visibles = 0;

  for (let i = 0; i < autos.length; i++) {
    const tarjeta = autos[i];

    // getElementsByTagName también funciona dentro de un elemento
    const nombre = tarjeta.getElementsByTagName("h3")[0].textContent.toLowerCase();
    const marcaAuto = tarjeta.getAttribute("data-marca").toLowerCase();
    const tipoAuto = tarjeta.getAttribute("data-tipo");

    const coincideTexto = nombre.includes(texto) || marcaAuto.includes(texto);
    const coincideTipo = tipoActual === "todos" || tipoActual === tipoAuto;
    const coincideMarca = marcasOk.includes(marcaAuto);

    if (coincideTexto && coincideTipo && coincideMarca) {
      tarjeta.style.display = "block";
      visibles++;
    } else {
      tarjeta.style.display = "none";
    }
  }

  contador.textContent = "Modelos encontrados: " + visibles + " de " + autos.length;
  sinResultados.style.display = visibles === 0 ? "block" : "none";
}

// ------------------------------------------------------------
// Eventos del buscador
// ------------------------------------------------------------
buscador.oninput = aplicarFiltros;

btnLimpiar.onclick = function () {
  buscador.value = "";
  tipoActual = "todos";

  for (let i = 0; i < filtros.length; i++) {
    filtros[i].classList.remove("activo");
  }
  filtros[0].classList.add("activo");

  for (let i = 0; i < marcasCheck.length; i++) {
    marcasCheck[i].checked = true;
  }

  aplicarFiltros();
  buscador.focus();
};

// ------------------------------------------------------------
// Botones de filtro por tipo (ByClassName)
// ------------------------------------------------------------
for (let i = 0; i < filtros.length; i++) {
  filtros[i].onclick = function () {
    tipoActual = this.getAttribute("data-tipo");

    for (let j = 0; j < filtros.length; j++) {
      filtros[j].classList.remove("activo");
    }
    this.classList.add("activo");

    aplicarFiltros();
  };
}

// ------------------------------------------------------------
// Checkbox de marcas (ByName)
// ------------------------------------------------------------
for (let i = 0; i < marcasCheck.length; i++) {
  marcasCheck[i].onchange = aplicarFiltros;
}

// ------------------------------------------------------------
// Resaltar tarjeta con el mouse (ByClassName)
// ------------------------------------------------------------
for (let i = 0; i < autos.length; i++) {
  autos[i].onmouseover = function () {
    this.classList.add("resaltado");
  };
  autos[i].onmouseout = function () {
    this.classList.remove("resaltado");
  };
}

// ------------------------------------------------------------
// Ordenar las tarjetas (usa data-precio y el h3)
// ------------------------------------------------------------
ordenSelect.onchange = function () {
  const criterio = this.value;

  // Array.from copia la colección viva a un arreglo normal
  const lista = Array.from(autos);

  if (criterio === "menor") {
    lista.sort(function (a, b) {
      return a.getAttribute("data-precio") - b.getAttribute("data-precio");
    });
  } else if (criterio === "mayor") {
    lista.sort(function (a, b) {
      return b.getAttribute("data-precio") - a.getAttribute("data-precio");
    });
  } else if (criterio === "nombre") {
    lista.sort(function (a, b) {
      const na = a.getElementsByTagName("h3")[0].textContent;
      const nb = b.getElementsByTagName("h3")[0].textContent;
      return na.localeCompare(nb);
    });
  } else {
    return; // "sin orden": no se hace nada
  }

  // Volver a insertar en el nuevo orden
  for (let i = 0; i < lista.length; i++) {
    catalogo.appendChild(lista[i]);
  }
};

// ------------------------------------------------------------
// Cotizador (ById + ByName)
// ------------------------------------------------------------
document.getElementById("btnCotizar").onclick = function () {
  const select = document.getElementById("modelo");
  const precioBase = parseInt(select.value);
  const nombreModelo = select.options[select.selectedIndex].text;

  let extra = null;
  let nombreColor = "";
  for (let i = 0; i < colores.length; i++) {
    if (colores[i].checked) {
      extra = parseInt(colores[i].value);
      nombreColor = colores[i].parentElement.textContent.trim().split(" ")[0];
    }
  }

  const resultado = document.getElementById("resultado");
  if (extra === null) {
    resultado.textContent = "Elige un color para cotizar.";
  } else {
    resultado.textContent =
      nombreModelo + " (" + nombreColor + "): $ " + (precioBase + extra);
  }
};

// Mostrar el contador apenas carga la página
aplicarFiltros();