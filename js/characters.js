const charactersEndpoint = "https://swapi.dev/api/people/";
const featuredCharacterIds = ["1", "5", "4"];
const characterProfiles = {
  1: {
    portrait: "https://lumiere-a.akamaihd.net/v1/images/luke-skywalker-main_7ffe21c7.jpeg?region=130%2C147%2C1417%2C796",
    source: "https://www.starwars.com/databank/luke-skywalker",
    summary: "Criado em Tatooine, Luke se juntou à Aliança Rebelde e seguiu o caminho dos Jedi.",
  },
  4: {
    portrait: "https://lumiere-a.akamaihd.net/v1/images/maul-shadow-lord-season-1-finale-darth-vader_9d1e251b.jpeg?region=238%2C0%2C1444%2C812",
    source: "https://www.starwars.com/databank/darth-vader",
    summary: "Antes de se tornar Darth Vader, Anakin Skywalker foi cavaleiro Jedi. Como lorde Sith, serviu ao Império.",
  },
  5: {
    portrait: "https://lumiere-a.akamaihd.net/v1/images/leia-organa-main_9af6ff81.jpeg?region=187%2C157%2C1400%2C786",
    source: "https://www.starwars.com/databank/leia-organa",
    summary: "Princesa de Alderaan, Leia liderou a luta da Aliança Rebelde contra o Império.",
  },
};
const characterList = document.getElementById("character-list");
const characterStatus = document.getElementById("character-status");
const characterSearch = document.getElementById("character-search");
const characterOrder = document.getElementById("character-order");
const characterClear = document.getElementById("character-clear");
const characterCardTemplate = document.getElementById(
  "character-card-template",
);

const characterModal = document.getElementById("characterModal");
const modalTitle = document.getElementById("characterModalTitle");
const modalRecordId = characterModal.querySelector("[data-modal-id]");
const modalPortrait = characterModal.querySelector("[data-modal-portrait]");
const modalSummary = characterModal.querySelector("[data-modal-summary]");
const modalSource = characterModal.querySelector("[data-modal-source]");
const modalHomeworld = characterModal.querySelector("[data-modal-homeworld]");
const modalHomeworldLink = modalHomeworld.querySelector("[data-homeworld-link]");

let characters = [];
let matchingCharacters = [];
const characterNameOrder = new Intl.Collator("pt-BR", { sensitivity: "base" });

let pageSize = 1;
const previousButton = document.getElementById("character-prev");
const nextButton = document.getElementById("character-next");
const pagination = previousButton.closest("nav");
const pageNumbers = document.getElementById("character-page-numbers");
const pageSelect = document.getElementById("character-page-select");
const pagePicker = pageSelect.closest("label");

let currentPage = 0;

previousButton.addEventListener("click", () => {
  goToCharacterPage(currentPage - 1, previousButton);
});

nextButton.addEventListener("click", () => {
  goToCharacterPage(currentPage + 1, nextButton);
});

pageNumbers.addEventListener("click", (event) => {
  const button = event.target.closest("[data-page-index]");
  if (button) {
    goToCharacterPage(Number(button.dataset.pageIndex), button);
  }
});

pageSelect.addEventListener("change", () => {
  goToCharacterPage(Number(pageSelect.value), pageSelect);
});

function goToCharacterPage(index, trigger) {
  const totalPages = Math.ceil(matchingCharacters.length / pageSize);

  if (
    !Number.isInteger(index) ||
    index < 0 ||
    index >= totalPages ||
    index === currentPage
  ) {
    return;
  }

  currentPage = index;
  renderCharacters();

  if (!trigger.isConnected || trigger.disabled) {
    pageNumbers.querySelector('[aria-current="page"]').focus();
  }
}

function renderCharacterPagination(totalPages) {
  previousButton.disabled = currentPage === 0;
  nextButton.disabled = currentPage + 1 >= totalPages;
  pagination.hidden = totalPages <= 1;
  if (pagination.hidden) {
    return;
  }

  const windowSize = totalPages <= 7 ? totalPages : 5;
  const start = Math.max(0, Math.min(currentPage - 2, totalPages - windowSize));
  const pageIndexes = new Set([0]);
  for (let index = start; index < start + windowSize; index++) {
    pageIndexes.add(index);
  }
  pageIndexes.add(totalPages - 1);

  const buttons = document.createDocumentFragment();
  let previousIndex = -1;
  for (const index of pageIndexes) {
    if (index - previousIndex > 1) {
      const gap = document.createElement("span");
      gap.className = "character-page-gap";
      gap.textContent = "…";
      gap.setAttribute("aria-hidden", "true");
      buttons.append(gap);
    }

    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn character-action character-page-number";
    button.dataset.pageIndex = String(index);
    button.textContent = String(index + 1);
    button.setAttribute("aria-label", `Página ${index + 1}`);
    if (index === currentPage) {
      button.setAttribute("aria-current", "page");
    }
    buttons.append(button);
    previousIndex = index;
  }
  pageNumbers.replaceChildren(buttons);

  pagePicker.hidden = totalPages <= 7;
  if (!pagePicker.hidden) {
    if (pageSelect.length !== totalPages) {
      pageSelect.replaceChildren(
        ...Array.from({ length: totalPages }, (_, index) =>
          new Option(String(index + 1), String(index)),
        ),
      );
    }
    pageSelect.value = String(currentPage);
  }
}

function normalizeCharacterName(value) {
  return value.trim().normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

function updateCharacterResults() {
  const query = normalizeCharacterName(characterSearch.value);
  matchingCharacters = characters
    .map((character, index) => ({ character, index }))
    .filter(({ character }) => normalizeCharacterName(character.name).includes(query));

  if (characterOrder.value === "name") {
    matchingCharacters.sort((first, second) =>
      characterNameOrder.compare(first.character.name, second.character.name),
    );
  }

  currentPage = 0;
  fitCharacterPage();
}

characterSearch.addEventListener("input", updateCharacterResults);
characterOrder.addEventListener("change", updateCharacterResults);
characterClear.addEventListener("click", () => {
  characterSearch.value = "";
  updateCharacterResults();
  characterSearch.focus();
});

function formatCharacterField(value, unit = "") {
  if (!value || value === "unknown" || value === "n/a") {
    return "Não informado";
  }

  return `${value}${unit}`;
}

function getCharacterId(character) {
  return character.url?.match(/\/people\/(\d+)\/?$/)?.[1];
}

function formatCharacterId(id) {
  return id ? `Personagem / ${id.padStart(2, "0")}` : "";
}

function setCharacterPortrait(image, source, name) {
  image.hidden = !source;
  if (!source) {
    image.removeAttribute("src");
    image.alt = "";
    return;
  }

  image.alt = name;
  image.onerror = () => {
    image.hidden = true;
    image.removeAttribute("src");
  };
  image.src = source;
}

function renderCharacters() {
  const cards = document.createDocumentFragment();

  const start = currentPage * pageSize;
  const visibleCharacters = matchingCharacters.slice(start, start + pageSize);

  visibleCharacters.forEach(({ character, index }) => {
    const card = characterCardTemplate.content.cloneNode(true);
    const id = getCharacterId(character);
    card.querySelector("[data-card-id]").textContent = formatCharacterId(id);
    setCharacterPortrait(
      card.querySelector("[data-card-portrait]"),
      characterProfiles[id]?.portrait,
      character.name,
    );
    card.querySelector("[data-character-name]").textContent = character.name;
    card.querySelector("[data-character-height]").textContent =
      formatCharacterField(character.height, " cm");
    card.querySelector("[data-character-birth-year]").textContent =
      formatCharacterField(character.birth_year);

    const detailsButton = card.querySelector("button");
    detailsButton.dataset.character = String(index);
    detailsButton.setAttribute(
      "aria-label",
      `Ver detalhes de ${character.name}`,
    );
    cards.append(card);
  });

  characterList.replaceChildren(cards);

  const total = matchingCharacters.length;
  const totalPages = Math.ceil(total / pageSize);

  renderCharacterPagination(totalPages);

  const countLabel = total === 1 ? "1 personagem" : `${total} personagens`;
  characterStatus.textContent = total
    ? `Página ${currentPage + 1} de ${totalPages} · ${countLabel}`
    : "Nenhum personagem encontrado.";
}

function fitCharacterPage() {
  const firstVisibleIndex = currentPage * pageSize;
  let columns = 1;

  if (window.matchMedia("(min-width: 1200px)").matches) {
    columns = 3;
  } else if (window.matchMedia("(min-width: 768px)").matches) {
    columns = 2;
  }

  pageSize = columns * 2;
  currentPage = Math.floor(firstVisibleIndex / pageSize);
  renderCharacters();

  if (document.documentElement.scrollHeight > window.innerHeight) {
    pageSize = columns;
    currentPage = Math.floor(firstVisibleIndex / pageSize);
    renderCharacters();
  }
}

characterModal.addEventListener("show.bs.modal", (event) => {
  const characterKey = event.relatedTarget?.dataset.character;
  const character = characters[characterKey];

  if (!character) {
    event.preventDefault();
    return;
  }

  modalTitle.textContent = character.name;
  const id = getCharacterId(character);
  const profile = characterProfiles[id];
  modalRecordId.textContent = formatCharacterId(id);
  setCharacterPortrait(modalPortrait, profile?.portrait, character.name);
  modalSummary.textContent = profile?.summary ?? "";
  modalSummary.hidden = !profile;
  modalSource.hidden = !profile;
  if (profile) {
    modalSource.href = profile.source;
  } else {
    modalSource.removeAttribute("href");
  }

  const homeworld = character.homeworld;
  const hasHomeworld = /^https:\/\/swapi\.dev\/api\/planets\/\d+\/?$/.test(homeworld);
  modalHomeworld.open = false;
  modalHomeworld.hidden = !hasHomeworld;
  if (hasHomeworld) {
    modalHomeworldLink.href = homeworld;
  } else {
    modalHomeworldLink.removeAttribute("href");
  }

  for (const field of characterModal.querySelectorAll(
    "[data-character-field]",
  )) {
    const value = character[field.dataset.characterField];
    field.textContent = formatCharacterField(value, field.dataset.unit ?? "");
  }
});

async function initializeCharacters() {
  try {
    const records = await loadCollection(charactersEndpoint, "people");
    const featured = featuredCharacterIds
      .map((id) => records.find((record) => getCharacterId(record) === id))
      .filter(Boolean);
    characters = [
      ...featured,
      ...records.filter((record) => !featured.includes(record)),
    ];
    updateCharacterResults();
    characterSearch.disabled = false;
    characterOrder.disabled = false;
    characterClear.disabled = false;
  } catch (error) {
    characterStatus.textContent =
      "Não foi possível carregar os personagens. Recarregue a página para tentar novamente.";
    console.error(error);
  }
}

initializeCharacters();

window.addEventListener("resize", () => {
  if (characters.length > 0) {
    fitCharacterPage();
  }
});
