import {NextResponse} from 'next/server'
import {getCurrentUser} from '@/lib/auth.js'
import {MIN_PASSWORD_LENGTH} from '@/lib/helper.js'

export const ok = (message, result = null) =>
	NextResponse.json({message, status: true, result})

export const fail = (message, httpStatus = 400) =>
	NextResponse.json({message, status: false, result: null}, {status: httpStatus})

// Parses the JSON body and turns unexpected errors into a generic 500.
export const handler = (fn) => async (request) => {
	let body
	try {
		body = await request.json()
	} catch {
		body = {}
	}

	try {
		return await fn(body ?? {})
	} catch (error) {
		console.error(error)
		return fail('Something went wrong. Please try again.', 500)
	}
}

// Same, but requires a valid session. The user always comes from the session,
// never from the request body.
export const userHandler = (fn) => handler(async (body) => {
	const user = await getCurrentUser()
	return user ? fn(body, user) : fail('Please log in first.', 401)
})

// Returns an error message, or null when the new password is fine.
export const passwordProblem = (password) =>
	typeof password !== 'string' || password.length < MIN_PASSWORD_LENGTH || password.length > 200
		? `Please enter a password of ${MIN_PASSWORD_LENGTH} to 200 characters.`
		: null

export const cleanText = (value, maxLength) => {
	const text = typeof value === 'string' ? value.trim() : ''
	return text.length <= maxLength ? text : ''
}

export const parseGameId = (value) => {
	const id = Number(value)
	return Number.isInteger(id) && id > 0 && id <= 2147483647 ? id : null
}
