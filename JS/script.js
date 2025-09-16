let preguntas = [
  "¿Cuántas chicas participaron en la creación de la página web?",
  "¿Cuál es el propósito principal de la página web?",
  "¿Qué colores predominan en el diseño de la página?",
  "¿Qué sección NO está incluida en la página?",
  "¿Qué lenguaje de programación se usó principalmente?",
  "¿Qué día se publicó la página web?",
  "¿Cuál es el nombre del grupo de las chicas?",
  "¿Qué contenido multimedia incluye la página?",
  "¿Qué elemento destaca en la página de inicio?",
  "¿Qué tipo de fuente usaron en los títulos?"
];

let opciones = [
  ["3", "4", "5", "6", "2"],
  ["Vender productos", "Blog de viajes", "Expresión creativa", "Juegos en línea", "Red social"],
  ["Rojo y negro", "Verde y azul", "Rosa y blanco", "Naranja y marrón", "Gris y celeste"],
  ["Inicio", "Sobre nosotras", "Contacto", "Galería", "Calendario escolar"],
  ["Python", "Java", "HTML/CSS/JS", "C++", "Ruby"],
  ["1 de enero", "14 de febrero", "16 de septiembre", "15 de septiembre", "25 de diciembre"],
  ["CodeGirls", "WebStars", "ChicasTech", "Power5", "FullStackers"],
  ["Solo texto", "Fotos y textos", "Solo videos", "Solo fotos", "Solo música"],
  ["Presentación", "Formulario de contacto", "Mapa del sitio", "Animaciones 3D", "Lista de compras"],
  ["Comic Sans", "Roboto", "Arial", "Times New Roman", "Google fonts"]
];

let puntajePorOpcion = [
  [0, 0, 5, 0, 0],
  [0, 0, 5, 0, 0],
  [0, 0, 5, 0, 0],
  [0, 0, 0, 0, 5],
  [0, 0, 5, 0, 0],
  [0, 0, 5, 0, 0],
  [0, 0, 0, 0, 5],
  [0, 5, 0, 0, 0],
  [5, 0, 0, 0, 0],
  [0, 0, 0, 0, 5]
];

let puntaje = 0;
let i = 0;

// Mostrar la siguiente pregunta
function siguientePregunta() {
  if (i >= preguntas.length) {
    mostrarResultados();
    return;
  }

  document.getElementById("pregunta").innerText = preguntas[i];
  document.getElementById("op1").innerText = opciones[i][0];
  document.getElementById("op2").innerText = opciones[i][1];
  document.getElementById("op3").innerText = opciones[i][2];
  document.getElementById("op4").innerText = opciones[i][3];
  document.getElementById("op5").innerText = opciones[i][4];
}

// Actualizar puntaje y avanzar
function actualizarPuntaje(indiceOpcion) {
  puntaje += puntajePorOpcion[i][indiceOpcion];
  i++;
  siguientePregunta();
}

// Mostrar los resultados en el mismo formulario
function mostrarResultados() {
  let mensaje = "";
  if (puntaje === 50) {
    mensaje = "🎉 ¡Eres una fanática del proyecto y lo conoces a la perfección!";
  } else if (puntaje > 25) {
    mensaje = "👏 ¡Sabes bastante sobre la página web!";
  } else {
    mensaje = "🤔 Parece que aún no conoces mucho del proyecto.";
  }

  document.getElementById("pregunta").innerHTML = "🎯 Resultado Final";

  let contenedor = document.querySelector("#quiz div");
  contenedor.innerHTML = `
    <p><strong>Puntaje Obtenido:</strong> ${puntaje} de 50</p>
    <p>${mensaje}</p>
    <button onclick="location.reload()">🔁 Reintentar</button>
  `;
}

// Asignar eventos a los botones
document.getElementById("op1").addEventListener("click", () => actualizarPuntaje(0));
document.getElementById("op2").addEventListener("click", () => actualizarPuntaje(1));
document.getElementById("op3").addEventListener("click", () => actualizarPuntaje(2));
document.getElementById("op4").addEventListener("click", () => actualizarPuntaje(3));
document.getElementById("op5").addEventListener("click", () => actualizarPuntaje(4));

// Mostrar la primera pregunta al cargar
siguientePregunta();