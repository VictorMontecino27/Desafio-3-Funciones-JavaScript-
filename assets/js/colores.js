document.addEventListener("DOMContentLoaded", () => {
  // Click: cada div de color cambia a negro
  ["c-azul", "c-rojo", "c-verde", "c-amarillo"].forEach(id => {
    const box = document.getElementById(id);
    box.addEventListener("click", () => { box.style.backgroundColor = "black"; });
  });

  // Teclas: a/s/d -> cambian #key
  let colorActual = "";
  const keyDiv = document.getElementById("key");

  function setearColorPorTecla(k) {
    if (k === "a") colorActual = "pink";       // rosado
    else if (k === "s") colorActual = "orange";// naranjo
    else if (k === "d") colorActual = "lightblue"; // celeste
  }
  function aplicarColorAKey() { if (colorActual) keyDiv.style.backgroundColor = colorActual; }

  // q/w/e -> crean nuevos divs morado/gris/café
  function crearDivColor(color) {
    const nuevo = document.createElement("div");
    nuevo.className = "cuadro";
    nuevo.style.border = "2px solid #000";
    nuevo.style.background = color;
    document.body.appendChild(nuevo);
  }

  document.addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    if (k === "a" || k === "s" || k === "d") { setearColorPorTecla(k); aplicarColorAKey(); }
    else if (k === "q") crearDivColor("purple");
    else if (k === "w") crearDivColor("gray");
    else if (k === "e") crearDivColor("saddlebrown");
  });
});
