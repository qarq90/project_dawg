import {createHash, randomBytes, scrypt, timingSafeEqual} from 'node:crypto'
import {promisify} from 'node:util'
import {cookies} from 'next/headers'
import {sql} from '@/lib/db.js'
import {SESSION_COOKIE} from '@/lib/session.js'

const scryptAsync = promisify(scrypt)
const SESSION_SECONDS = 7 * 24 * 60 * 60

const hashToken = (token) => createHash('sha256').update(token).digest('hex')

export async function hashPassword(password) {
	const salt = randomBytes(16).toString('hex')
	const key = await scryptAsync(password, salt, 64)
	return `${salt}:${key.toString('hex')}`
}

export async function verifyPassword(password, stored) {
	const [salt, hash] = stored.split(':')
	const key = await scryptAsync(password, salt, 64)
	return timingSafeEqual(key, Buffer.from(hash, 'hex'))
}

export async function createSession(userId) {
	const token = randomBytes(32).toString('hex')
	const expires = new Date(Date.now() + SESSION_SECONDS * 1000)

	await sql`DELETE FROM sessions WHERE expires_at < now()`
	await sql`
		INSERT INTO sessions (token_hash, user_id, expires_at)
		VALUES (${hashToken(token)}, ${userId}, ${expires.toISOString()})
	`

	const cookieStore = await cookies()
	cookieStore.set(SESSION_COOKIE, token, {
		httpOnly: true,
		sameSite: 'lax',
		secure: process.env.NODE_ENV === 'production',
		path: '/',
		expires,
	})
}

export async function destroySession() {
	const cookieStore = await cookies()
	const token = cookieStore.get(SESSION_COOKIE)?.value
	cookieStore.delete(SESSION_COOKIE)
	if (token) {
		await sql`DELETE FROM sessions WHERE token_hash = ${hashToken(token)}`
	}
}

// After a password change, sign out every other device.
export async function destroyOtherSessions(userId) {
	const cookieStore = await cookies()
	const token = cookieStore.get(SESSION_COOKIE)?.value ?? ''
	await sql`DELETE FROM sessions WHERE user_id = ${userId} AND token_hash <> ${hashToken(token)}`
}

export async function getCurrentUser() {
	const cookieStore = await cookies()
	const token = cookieStore.get(SESSION_COOKIE)?.value
	if (!token) {
		return null
	}

	const [user] = await sql`
		SELECT users.id, users.email, users.user_name
		FROM sessions JOIN users ON users.id = sessions.user_id
		WHERE sessions.token_hash = ${hashToken(token)} AND sessions.expires_at > now()
	`
	return user ?? null
}

// The only user fields that may be sent to the browser.
export const publicUser = (user) => ({email_id: user.email, user_name: user.user_name})
