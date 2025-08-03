function getRandomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

let elementos = document.querySelectorAll("body *");
for (let elemento of elementos) {
  elemento.style.transition = "background-color 0.2s ease";
  elemento.style.display = "flex"
  elemento.style.padding = "20px"
  elemento.style.borderRadius = "20px"

  elemento.addEventListener("mouseenter", (event) => {
    event.target.style.backgroundColor = getRandomColor();
  });
  elemento.addEventListener("mouseout", (event) => {
    event.target.style.backgroundColor = "white";
  });
}

for (let elemento of elementos) {
  elemento.addEventListener("contextmenu", (event) => {
    event.preventDefault();
  });
}