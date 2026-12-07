const features = {
  planets: {
    image:
      "https://lumiere-a.akamaihd.net/v1/images/tatooine-main_9542b896.jpeg?region=165%2C0%2C949%2C534",
    description:
      "Explore os personagens, os mundos e os veículos de Star Wars. Na imagem, Tatooine é o ponto de partida.",
    href: "./pages/planets.html",
    label: "Explorar planetas",
  },
  characters: {
    image:
      "https://lumiere-a.akamaihd.net/v1/images/luke-skywalker-main_7ffe21c7.jpeg?region=130%2C147%2C1417%2C796",
    description:
      "Comece com Luke Skywalker e conheça os Jedi, líderes e pilotos que marcaram a galáxia.",
    href: "./pages/characters.html",
    label: "Explorar personagens",
  },
  vehicles: {
    image:
      "https://lumiere-a.akamaihd.net/v1/images/sandcrawler-main_eb1b036b.jpeg?region=251%2C20%2C865%2C487",
    description:
      "Dos desertos de Tatooine às cidades da galáxia, descubra como veículos como o Sand Crawler são usados.",
    href: "./pages/vehicles.html",
    label: "Explorar veículos",
  },
};

let featureImage = document.querySelector("[data-feature-image]");
const featureDescription = document.querySelector("[data-feature-description]");
const featureLink = document.querySelector("[data-feature-link]");
const featureControls = document.querySelector(".ga-hero-controls");
const featureButtons = featureControls.querySelectorAll("[data-feature]");

let isTransitioning = false;

async function selectFeature(selectedButton) {
  if (
    isTransitioning ||
    selectedButton.getAttribute("aria-pressed") === "true"
  ) {
    return;
  }

  const feature = features[selectedButton.dataset.feature];
  const nextImage = new Image();

  nextImage.className = featureImage.className;
  nextImage.alt = featureImage.alt;
  nextImage.setAttribute("data-feature-image", "");
  nextImage.src = feature.image;

  isTransitioning = true;

  try {
    await nextImage.decode();
    featureImage.after(nextImage);

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const slide = nextImage.animate(
        [{ transform: "translateX(100%)" }, { transform: "translateX(0)" }],
        { duration: 850, easing: "ease-in-out" },
      );

      await slide.finished;
    }

    featureImage.remove();
    featureImage = nextImage;

    featureDescription.textContent = feature.description;
    featureLink.href = feature.href;
    featureLink.textContent = feature.label;

    for (const button of featureButtons) {
      button.setAttribute("aria-pressed", String(button === selectedButton));
    }
  } catch (error) {
    nextImage.remove();
    console.warn("Could not switch the featured image.", error);
  } finally {
    isTransitioning = false;
  }
}

for (const button of featureButtons) {
  button.addEventListener("click", () => selectFeature(button));
}
featureControls.hidden = false;
