function setupCatalog(config) {
  const { key, resource, singular, plural, cardFields, facts, relations } = config;
  const profiles = databankProfiles[resource];
  const byId = (suffix) => document.getElementById(`${key}-${suffix}`);
  const list = byId("list");
  const status = byId("status");
  const search = byId("search");
  const order = byId("order");
  const clear = byId("clear");
  const retry = byId("retry");
  const template = byId("card-template");
  const previous = byId("prev");
  const next = byId("next");
  const pagination = previous.closest("nav");
  const pageNumbers = byId("page-numbers");
  const pageSelect = byId("page-select");
  const pagePicker = pageSelect.closest("label");
  const modal = document.getElementById(`${key}Modal`);
  const modalTitle = document.getElementById(`${key}ModalTitle`);
  const modalId = modal.querySelector("[data-modal-id]");
  const modalImage = modal.querySelector("[data-modal-portrait]");
  const modalSummary = modal.querySelector("[data-modal-summary]");
  const modalSource = modal.querySelector("[data-modal-source]");
  const modalSourceLabel = modalSource.querySelector("[data-modal-source-label]");
  const modalFacts = modal.querySelector("[data-modal-facts]");
  const modalSections = modal.querySelector("[data-modal-sections]");
  const collator = new Intl.Collator("pt-BR", { sensitivity: "base" });

  let records = [];
  let matches = [];
  let pageSize = 1;
  let currentPage = 0;

  function recordId(record) {
    return typeof record.url === "string" ? record.url.match(/\/(\d+)\/?$/)?.[1] : undefined;
  }

  function recordLabel(id) {
    return id ? `${singular} / ${id.padStart(2, "0")}` : "";
  }

  function normalizeName(value) {
    return value.trim().normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
  }

  function formatField(value, unit = "") {
    if (value == null || value === "" || /^(unknown|n\/a)$/i.test(value)) {
      return "Não informado";
    }
    if (/^none$/i.test(value)) {
      return "Nenhum";
    }
    const translations = config.translations ?? {};
    const text = String(value).split(", ").map((part) =>
      translations[part.toLowerCase()] ?? part,
    ).join(", ");
    return `${text}${unit}`;
  }

  function setImage(image, source, name) {
    image.hidden = !source;
    image.alt = source ? name : "";
    if (!source) {
      image.removeAttribute("src");
      return;
    }
    image.onerror = () => {
      image.hidden = true;
      image.removeAttribute("src");
    };
    image.src = source;
  }

  function fillFacts(container, record, fields, tiles = false) {
    const content = document.createDocumentFragment();
    for (const [field, label, unit] of fields) {
      const term = document.createElement("dt");
      term.textContent = label;
      const value = document.createElement("dd");
      value.textContent = formatField(record[field], unit);
      if (tiles) {
        const tile = document.createElement("div");
        tile.append(term, value);
        content.append(tile);
      } else {
        content.append(term, value);
      }
    }
    container.replaceChildren(content);
  }

  function apiLink(url, label) {
    const reference =
      typeof url === "string"
        ? url.match(/^https:\/\/swapi\.dev\/api\/(people|planets|films|species|vehicles|starships)\/(\d+)\/?$/)
        : null;
    if (!reference) {
      return null;
    }
    const [, collection, id] = reference;
    const link = document.createElement("a");
    link.href = url;
    link.textContent = label ?? swapiReferenceNames[collection]?.[id] ?? `Registro ${id} na SWAPI`;
    return link;
  }

  function detailSection(label, content) {
    const details = document.createElement("details");
    details.className = "catalog-detail-section";
    const summary = document.createElement("summary");
    summary.textContent = label;
    details.append(summary, content);
    return details;
  }

  function renderModalSections(record) {
    const sections = document.createDocumentFragment();
    const extraFacts = facts.slice(7);
    if (extraFacts.length) {
      const extra = document.createElement("dl");
      extra.className = "catalog-details mb-0";
      fillFacts(extra, record, extraFacts);
      sections.append(detailSection("Mais dados", extra));
    }

    for (const [field, label] of relations) {
      const references = Array.isArray(record[field]) ? record[field] : [record[field]];
      const links = document.createElement("ul");
      links.className = "mb-0";
      for (const url of references) {
        const link = apiLink(url);
        if (link) {
          const item = document.createElement("li");
          item.append(link);
          links.append(item);
        }
      }
      if (links.children.length) {
        sections.append(detailSection(label, links));
      }
    }

    const metadata = document.createElement("dl");
    metadata.className = "catalog-details mb-2";
    fillFacts(metadata, record, [
      ["created", "Registro criado"],
      ["edited", "Última atualização"],
    ]);
    const source = document.createDocumentFragment();
    source.append(metadata);
    const recordLink = apiLink(record.url, "Consultar registro na SWAPI");
    if (recordLink) {
      source.append(recordLink);
    }
    sections.append(detailSection("Dados da API", source));
    modalSections.replaceChildren(sections);
  }

  function renderPagination(totalPages) {
    previous.disabled = currentPage === 0;
    next.disabled = currentPage + 1 >= totalPages;
    pagination.hidden = totalPages <= 1;
    if (pagination.hidden) return;

    const windowSize = totalPages <= 7 ? totalPages : 5;
    const start = Math.max(0, Math.min(currentPage - 2, totalPages - windowSize));
    const indexes = new Set([0]);
    for (let index = start; index < start + windowSize; index++) indexes.add(index);
    indexes.add(totalPages - 1);

    const buttons = document.createDocumentFragment();
    let previousIndex = -1;
    for (const index of indexes) {
      if (index - previousIndex > 1) {
        const gap = document.createElement("span");
        gap.className = "catalog-page-gap";
        gap.textContent = "…";
        gap.setAttribute("aria-hidden", "true");
        buttons.append(gap);
      }
      const button = document.createElement("button");
      button.type = "button";
      button.className = "btn catalog-action catalog-page-number";
      button.dataset.pageIndex = String(index);
      button.textContent = String(index + 1);
      button.setAttribute("aria-label", `Página ${index + 1}`);
      if (index === currentPage) button.setAttribute("aria-current", "page");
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

  function render() {
    const cards = document.createDocumentFragment();
    const start = currentPage * pageSize;
    for (const { record, index } of matches.slice(start, start + pageSize)) {
      const card = template.content.cloneNode(true);
      const id = recordId(record);
      card.querySelector("[data-card-id]").textContent = recordLabel(id);
      card.querySelector("[data-card-name]").textContent = record.name;
      setImage(card.querySelector("[data-card-portrait]"), profiles[id]?.portrait, record.name);
      fillFacts(card.querySelector("[data-card-facts]"), record, cardFields, true);

      const button = card.querySelector("button");
      button.dataset.recordIndex = String(index);
      button.setAttribute("aria-label", `Ver detalhes de ${record.name}`);
      cards.append(card);
    }
    list.replaceChildren(cards);

    const total = matches.length;
    const pages = Math.ceil(total / pageSize);
    renderPagination(pages);
    const label = total === 1 ? singular : plural;
    status.textContent = total
      ? `Página ${currentPage + 1} de ${pages} · ${total} ${label}`
      : records.length
        ? `Nenhum resultado para “${search.value.trim()}”.`
        : "Esta coleção está vazia.";
  }

  function fitPage() {
    const firstIndex = currentPage * pageSize;
    let columns = 1;
    if (window.matchMedia("(min-width: 1200px)").matches) {
      columns = 3;
    } else if (window.matchMedia("(min-width: 768px)").matches) {
      columns = 2;
    }
    pageSize = columns * 2;
    currentPage = Math.floor(firstIndex / pageSize);
    render();
    if (document.documentElement.scrollHeight > window.innerHeight && matches.length > columns) {
      pageSize = columns;
      currentPage = Math.floor(firstIndex / pageSize);
      render();
    }
  }

  function goToPage(index, trigger) {
    const pages = Math.ceil(matches.length / pageSize);
    if (!Number.isInteger(index) || index < 0 || index >= pages || index === currentPage) return;
    currentPage = index;
    render();
    if (!trigger.isConnected || trigger.disabled) {
      pageNumbers.querySelector('[aria-current="page"]').focus();
    }
  }

  function updateResults() {
    const term = normalizeName(search.value);
    matches = records.map((record, index) => ({ record, index }))
      .filter(({ record }) => normalizeName(record.name).includes(term));
    if (order.value === "name") {
      matches.sort((first, second) => collator.compare(first.record.name, second.record.name));
    }
    currentPage = 0;
    fitPage();
  }

  async function initialize(fromRetry = false) {
    retry.hidden = true;
    status.textContent = `Carregando ${plural}…`;
    try {
      const collection = await loadCollection(`https://swapi.dev/api/${resource}/`, resource);
      const featured = Object.keys(profiles)
        .filter((id) => Number.isInteger(profiles[id].order))
        .sort((first, second) => profiles[first].order - profiles[second].order)
        .map((id) => collection.find((record) => recordId(record) === id))
        .filter(Boolean);
      records = [...featured, ...collection.filter((record) => !featured.includes(record))];
      updateResults();
      search.disabled = order.disabled = clear.disabled = false;
      if (fromRetry) search.focus();
    } catch (error) {
      status.textContent = `Não foi possível carregar ${plural}.`;
      retry.hidden = false;
      if (fromRetry) retry.focus();
      console.error(error);
    }
  }

  previous.addEventListener("click", () => goToPage(currentPage - 1, previous));
  next.addEventListener("click", () => goToPage(currentPage + 1, next));
  pageSelect.addEventListener("change", () => goToPage(Number(pageSelect.value), pageSelect));
  pageNumbers.addEventListener("click", (event) => {
    const button = event.target.closest("[data-page-index]");
    if (button) goToPage(Number(button.dataset.pageIndex), button);
  });
  search.addEventListener("input", updateResults);
  order.addEventListener("change", updateResults);
  clear.addEventListener("click", () => {
    search.value = "";
    updateResults();
    search.focus();
  });
  retry.addEventListener("click", () => initialize(true));
  window.addEventListener("resize", () => {
    if (records.length && !modal.classList.contains("show")) fitPage();
  });

  modal.addEventListener("show.bs.modal", (event) => {
    const record = records[event.relatedTarget?.dataset.recordIndex];
    if (!record) {
      event.preventDefault();
      return;
    }
    const id = recordId(record);
    const profile = profiles[id];
    modalTitle.textContent = record.name;
    modalId.textContent = recordLabel(id);
    setImage(modalImage, profile?.portrait, record.name);
    modalSummary.textContent = profile?.summary ?? "";
    modalSummary.hidden = !profile?.summary;
    modalSource.hidden = !profile;
    if (profile) {
      const sourceLabel = profile.sourceLabel ?? "Consultar no Databank";
      modalSourceLabel.textContent = sourceLabel;
      modalSource.href = profile.source;
      modalSource.setAttribute("aria-label", `${sourceLabel} — ${profile.title}`);
    } else {
      modalSource.removeAttribute("href");
      modalSource.removeAttribute("aria-label");
    }
    fillFacts(modalFacts, record, facts.slice(0, 7));
    renderModalSections(record);
    modal.querySelector(".modal-body").scrollTop = 0;
  });

  initialize();
}
