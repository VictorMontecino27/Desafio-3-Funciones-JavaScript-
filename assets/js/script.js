// Función que recibe el elemento clickeado y un color (por defecto: verde)
function pintar(elemento, color = "green") {
  elemento.style.backgroundColor = color;
}

document.addEventListener("DOMContentLoaded", () => {
  const ele = document.getElementById("ele1");
  console.log("[pintar] DOM listo, ele:", !!ele);   // debug

  ele.addEventListener("click", (event) => {
    pintar(event.currentTarget, "yellow");          // al click: amarillo
  });
});