setupCatalog({
  key: "vehicle",
  resource: "vehicles",
  singular: "veículo",
  plural: "veículos",
  cardFields: [
    ["vehicle_class", "Classe"],
    ["passengers", "Passageiros"],
  ],
  facts: [
    ["model", "Modelo"],
    ["vehicle_class", "Classe"],
    ["manufacturer", "Fabricante"],
    ["length", "Comprimento", " m"],
    ["crew", "Tripulação"],
    ["passengers", "Passageiros"],
    ["max_atmosphering_speed", "Velocidade atmosférica"],
    ["cost_in_credits", "Custo", " créditos"],
    ["cargo_capacity", "Capacidade de carga", " kg"],
    ["consumables", "Autonomia de suprimentos"],
  ],
  relations: [
    ["pilots", "Pilotos"],
    ["films", "Filmes"],
  ],
  translations: {
    wheeled: "Com rodas",
    airspeeder: "Aeronave",
    walker: "Andador",
    repulsorcraft: "Veículo de repulsão",
    speeder: "Speeder",
    "sail barge": "Barca à vela",
  },
});
