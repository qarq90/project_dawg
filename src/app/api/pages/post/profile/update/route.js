import {cleanText, fail, ok, passwordProblem, userHandler} from '@/lib/api.js'
import {destroyOtherSessions, hashPassword, verifyPassword} from '@/lib/auth.js'
import {sql} from '@/lib/db.js'
import {allowPasswordAttempt, clearPasswordAttempts} from '@/lib/loginLimit.js'

// An empty password means "keep the current one". Changing it requires the
// current password.
export const POST = userHandler(async ({password, current_password, user_name}, user) => {
	const userName = cleanText(user_name, 50)
	if (!userName) {
		return fail('Please enter a username of up to 50 characters.')
	}

	if (password) {
		const problem = passwordProblem(password)
		if (problem) {
			return fail(problem)
		}
		if (typeof current_password !== 'string' || !current_password || current_password.length > 200) {
			return fail('Please enter your current password.')
		}
		if (!(await allowPasswordAttempt(user.email))) {
			return fail('Too many attempts. Please try again in 15 minutes.', 429)
		}
		const [{password_hash}] = await sql`SELECT password_hash FROM users WHERE id = ${user.id}`
		if (!(await verifyPassword(current_password, password_hash))) {
			return fail('Your current password is incorrect.', 403)
		}
		await clearPasswordAttempts(user.email)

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
