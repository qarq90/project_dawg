// Fetches from the RAWG games API. `query` is a query string without the key.
export async function fetchRawg(path, query = '') {
	const key = process.env.NEXT_PUBLIC_RAWG_API_KEY
	const response = await fetch(`https://api.rawg.io/api/${path}?key=${key}${query ? `&${query}` : ''}`)
	if (!response.ok) {
		throw new Error(`RAWG request for ${path} failed with status ${response.status}`)
	}
	return response.json()
}
