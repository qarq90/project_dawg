import {fail, handler, ok} from '@/lib/api.js'
import {createSession, publicUser, verifyPassword} from '@/lib/auth.js'
import {sql} from '@/lib/db.js'

export const POST = handler(async ({email_id, password}) => {
	if (typeof email_id !== 'string' || typeof password !== 'string') {
		return fail('Email and password are required.')
	}

	const [user] = await sql`
		SELECT id, email, user_name, password_hash FROM users
		WHERE email = ${email_id.trim().toLowerCase()}
	`
	if (!user || !(await verifyPassword(password, user.password_hash))) {
		return fail('Incorrect email or password.', 401)
	}

	await createSession(user.id)
	return ok('Login Successful', publicUser(user))
})
