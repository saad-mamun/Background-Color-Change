const hex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];
const btn = document.getElementById("btn");
const colorText = document.querySelector(".color");

btn.addEventListener("click", function () {
  let hexColor = "#";

  // Loop 6 times to generate a 6-digit hex code
  for (let i = 0; i < 6; i++) {
    hexColor += hex[getRandomNumber()];
  }

  // Update the UI
  colorText.textContent = hexColor;
  document.body.style.backgroundColor = hexColor;
});

// Function to get a random index from the hex array
function getRandomNumber() {
  return Math.floor(Math.random() * hex.length);
}
