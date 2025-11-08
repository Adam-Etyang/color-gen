const btn = document.querySelector("button");
const info = document.querySelector("p");
function random(num) {
  return Math.floor(Math.random() * (num + 1));
};

btn.addEventListener("click", () => {
  const rndCol = `rgb(${random(255)}, ${random(255)}, ${random(255)})`;
  console.log(`The colour is : ${rndCol}`);
  document.body.style.backgroundColor = rndCol;
  info.textContent = `Colour(rgb values): ${rndCol}`;

});
