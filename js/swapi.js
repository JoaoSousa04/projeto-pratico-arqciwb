async function fetchCollection(endpoint) {
  const records = [];
  const visitedPages = new Set();
  let pageUrl = endpoint;
  let expectedCount;

  while (pageUrl !== null) {
    if (visitedPages.has(pageUrl)) {
      throw new Error(`URL repetida na paginação da SWAPI: ${pageUrl}`);
    }
    visitedPages.add(pageUrl);
    const response = await fetch(pageUrl);

    if (!response.ok) {
      throw new Error(`SWAPI retornou HTTP ${response.status}: ${pageUrl}`);
    }

    const page = await response.json();

    if (
      !Array.isArray(page.results) ||
      !page.results.every((record) => typeof record?.name === "string") ||
      !Number.isSafeInteger(page.count) ||
      page.count < 0 ||
      (expectedCount !== undefined && page.count !== expectedCount) ||
      (page.next !== null && (typeof page.next !== "string" || !page.next.trim()))
    ) {
      throw new Error(`Resposta inesperada da SWAPI: ${pageUrl}`);
    }

    expectedCount ??= page.count;
    records.push(...page.results);
    pageUrl = page.next;
  }

  if (records.length !== expectedCount) {
    throw new Error(
      `Coleção incompleta: esperado ${expectedCount}, recebido ${records.length}`,
    );
  }

  return records;
}
