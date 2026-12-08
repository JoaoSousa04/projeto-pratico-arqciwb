const characters = {
  luke: {
    name: "Luke Skywalker",
    height: "172 cm",
    birthYear: "19 BBY",
    eyeColor: "Azuis",
  },
  leia: {
    name: "Leia Organa",
    height: "150 cm",
    birthYear: "19 BBY",
    eyeColor: "Castanhos",
  },
  vader: {
    name: "Darth Vader",
    height: "202 cm",
    birthYear: "41,9 BBY",
    eyeColor: "Amarelos",
  },
};

const characterModal = document.getElementById("characterModal");
const modalTitle = document.getElementById("characterModalTitle");
const modalHeight = document.getElementById("characterModalHeight");
const modalBirthYear = document.getElementById("characterModalBirthYear");
const modalEyeColor = document.getElementById("characterModalEyeColor");

characterModal.addEventListener("show.bs.modal", (event) => {
  const characterKey = event.relatedTarget?.dataset.character;
  const character = characters[characterKey];

  if (!character) {
    event.preventDefault();
    return;
  }

  modalTitle.textContent = character.name;
  modalHeight.textContent = character.height;
  modalBirthYear.textContent = character.birthYear;
  modalEyeColor.textContent = character.eyeColor;
});
