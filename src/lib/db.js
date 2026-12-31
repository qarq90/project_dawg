import {neon} from '@neondatabase/serverless'

let client

// Created on first use so `next build` works without DATABASE_URL.
export function sql(strings, ...values) {
	if (!client) {
		if (!process.env.DATABASE_URL) {
			throw new Error('DATABASE_URL is not set')
		}
		// Queries must always hit the database, never the Next.js fetch cache.
		client = neon(process.env.DATABASE_URL, {fetchOptions: {cache: 'no-store'}})
	}
	return client(strings, ...values)
}
