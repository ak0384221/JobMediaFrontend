export async function fetchApi(path: string, options?: RequestInit) {
  // default base can be changed via environment variable
  const base = process.env.NEXT_PUBLIC_API_BASE || ""; // empty means same origin
  const url = base + path;
  const res = await fetch(url, options);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Request failed with status ${res.status}`);
  }
  return res.json();
}
