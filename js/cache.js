async function loadCollection(endpoint, resource) {
  const cacheKey = `swapi:v1:${resource}`;

  try {
    const cached = JSON.parse(localStorage.getItem(cacheKey));

    if (
      Array.isArray(cached?.records) &&
      cached.records.length === cached.count &&
      cached.records.every((record) => typeof record?.name === "string")
    ) {
      return cached.records;
    }
  } catch (error) {
    console.warn(`Não foi possível ler o ${resource} cache.`, error);
  }

  const records = await fetchCollection(endpoint);

  try {
    localStorage.setItem(
      cacheKey,
      JSON.stringify({ count: records.length, records }),
    );
  } catch (error) {
    console.warn(`Não foi possível salvar o ${resource} cache.`, error);
  }

  return records;
}
