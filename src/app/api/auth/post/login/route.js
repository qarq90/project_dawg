import {fail, handler, ok} from '@/lib/api.js'
import {createSession, publicUser, verifyPassword} from '@/lib/auth.js'
import {sql} from '@/lib/db.js'
import {allowPasswordAttempt, clearPasswordAttempts} from '@/lib/loginLimit.js'

export const POST = handler(async ({email_id, password}) => {
	if (typeof email_id !== 'string' || typeof password !== 'string') {
		return fail('Email and password are required.')
	}

	const email = email_id.trim().toLowerCase()
	if (email.length > 254 || password.length > 200) {
		return fail('Incorrect email or password.', 401)
	}
	if (!(await allowPasswordAttempt(email))) {
		return fail('Too many attempts. Please try again in 15 minutes.', 429)
	}

	const [user] = await sql`
		SELECT id, email, user_name, password_hash FROM users
		WHERE email = ${email}
	`
	if (!user || !(await verifyPassword(password, user.password_hash))) {
		return fail('Incorrect email or password.', 401)
	}

	await clearPasswordAttempts(email)
	await createSession(user.id)
	return ok('Login Successful', publicUser(user))
})
