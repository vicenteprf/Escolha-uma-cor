const colors = [
  { value: "green", label: "Verde" },
  { value: "yellow", label: "Amarelo" },
  { value: "purple", label: "Roxo" },
  { value: "blue", label: "Azul" },
  { value: "red", label: "Vermelho" },
];

const btn = document.getElementById("btn");
const color = document.querySelector(".color");

btn.addEventListener("click", function () {
  const randomIndex = getRandomColor();
  const chosen = colors[randomIndex];
  document.body.style.background = chosen.value;
  color.textContent = chosen.label;
});

function getRandomColor() {
  return Math.floor(Math.random() * colors.length);
}
