const vehicles = {
  sandCrawler: {
    name: "Sand Crawler",
    vehicleClass: "Sobre esteiras",
    capacity: "30 passageiros",
    crew: "46",
  },
  skyhopper: {
    name: "T-16 skyhopper",
    vehicleClass: "Aeronave",
    capacity: "1 passageiro",
    crew: "1",
  },
};

const vehicleModal = document.getElementById("vehicleModal");
const modalTitle = document.getElementById("vehicleModalTitle");
const modalVehicleClass = document.getElementById("vehicleModalVehicleClass");
const modalCapacity = document.getElementById("vehicleModalCapacity");
const modalCrew = document.getElementById("vehicleModalCrew");

vehicleModal.addEventListener("show.bs.modal", (event) => {
  const vehicleKey = event.relatedTarget?.dataset.vehicle;
  const vehicle = vehicles[vehicleKey];

  if (!vehicle) {
    event.preventDefault();
    return;
  }

  modalTitle.textContent = vehicle.name;
  modalVehicleClass.textContent = vehicle.vehicleClass;
  modalCapacity.textContent = vehicle.capacity;
  modalCrew.textContent = vehicle.crew;
});
