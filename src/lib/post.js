// POSTs JSON to one of our own API routes. Always resolves to
// {status, message, result}, including when the network fails.
export async function post(url, body = {}) {
	try {
		const response = await fetch(url, {
			method: 'POST',
			headers: {'Content-Type': 'application/json'},
			body: JSON.stringify(body),
		})
		return await response.json()
	} catch (error) {
		console.error(error)
		return {status: false, message: 'Could not reach the server. Please try again.', result: null}
	}
}
