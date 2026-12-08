const planets = {
  tatooine: {
    name: "Tatooine",
    climate: "Árido",
    terrain: "Deserto",
    population: "200.000",
  },
  alderaan: {
    name: "Alderaan",
    climate: "Temperado",
    terrain: "Montanhas e pradarias",
    population: "2.000.000.000",
  },
};

const planetModal = document.getElementById("planetModal");
const modalTitle = document.getElementById("planetModalTitle");
const modalClimate = document.getElementById("planetModalClimate");
const modalTerrain = document.getElementById("planetModalTerrain");
const modalPopulation = document.getElementById("planetModalPopulation");

planetModal.addEventListener("show.bs.modal", (event) => {
  const planetKey = event.relatedTarget?.dataset.planet;
  const planet = planets[planetKey];

  if (!planet) {
    event.preventDefault();
    return;
  }

  modalTitle.textContent = planet.name;
  modalClimate.textContent = planet.climate;
  modalTerrain.textContent = planet.terrain;
  modalPopulation.textContent = planet.population;
});
