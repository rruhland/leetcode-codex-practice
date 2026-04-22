export async function requestProblemImport(payload) {
  const response = await fetch("/api/import-problem", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.status || "Problem import failed.");
  }

  return result;
}
