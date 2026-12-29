import {cleanText, fail, ok, userHandler} from '@/lib/api.js'
import {destroyOtherSessions, hashPassword} from '@/lib/auth.js'
import {sql} from '@/lib/db.js'

// An empty password means "keep the current one".
export const POST = userHandler(async ({password, user_name}, user) => {
	const userName = cleanText(user_name, 50)
	if (!userName) {
		return fail('Please enter a username of up to 50 characters.')
	}
	if (password && (typeof password !== 'string' || password.length > 200)) {
		return fail('Please enter a password of up to 200 characters.')
	}

	if (password) {
		await sql`
			UPDATE users SET user_name = ${userName}, password_hash = ${await hashPassword(password)}
			WHERE id = ${user.id}
		`
		await destroyOtherSessions(user.id)
	} else {
		await sql`UPDATE users SET user_name = ${userName} WHERE id = ${user.id}`
	}

	return ok('Account Updated Successfully', {email_id: user.email, user_name: userName})
})
