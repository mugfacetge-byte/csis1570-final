// Array of Halo facts
const haloFacts = [
  "Master Chief was only 6 years old when he was chosen for the Spartan-II program.",
  "Cortana was created from a flash-cloned copy of Dr. Catherine Halsey's brain.",
  "Sergeant Johnson served in the early ORION program before the Spartans existed.",
  "The Halo rings were built by the Forerunners as a weapon against the Flood.",
  "Master Chief's birthday is March 7, 2511, on the planet Eridanus II."
];

let currentIndex = 0;

// Cycles to the next fact in the array and displays it
function showNextFact() {
  // Loop through the array until we reach the current index
  for (let i = 0; i < haloFacts.length; i++) {
    if (i === currentIndex) {
      document.querySelector("#fact-output").textContent = haloFacts[i];
    }
  }

  // Move to the next fact (wrap around to the start)
  currentIndex = currentIndex + 1;
  if (currentIndex === haloFacts.length) {
    currentIndex = 0;
  }
}

// Button click listener
const factButton = document.querySelector("#fact-button");
factButton.addEventListener("click", showNextFact);
