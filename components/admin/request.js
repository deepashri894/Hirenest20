export async function adminRequest(table, method = 'GET', body, id) {
  const query = id === undefined ? '' : `?id=${encodeURIComponent(id)}`;
  const response = await fetch(`/api/admin/${encodeURIComponent(table)}${query}`, {
    method,
    headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || 'The request could not be completed.');
  return result;
}
