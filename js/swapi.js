async function fetchCollection(endpoint) {
  const records = [];
  let pageUrl = endpoint;
  let expectedCount;

  while (pageUrl !== null) {
    const response = await fetch(pageUrl);

    if (!response.ok) {
      throw new Error(`SWAPI retornou HTTP ${response.status}: ${pageUrl}`);
    }

    const page = await response.json();

    if (
      !Array.isArray(page.results) ||
      !Number.isInteger(page.count) ||
      (page.next !== null && typeof page.next !== "string")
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
