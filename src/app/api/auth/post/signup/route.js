import {cleanText, fail, handler, ok} from '@/lib/api.js'
import {hashPassword} from '@/lib/auth.js'
import {sql} from '@/lib/db.js'
import {emailRegex} from '@/lib/helper.js'

export const POST = handler(async ({email_id, password, user_name}) => {
	const email = cleanText(email_id, 254).toLowerCase()
	const userName = cleanText(user_name, 50)

	if (!emailRegex.test(email)) {
		return fail('Please enter a valid email address.')
	}
	if (!userName) {
		return fail('Please enter a username of up to 50 characters.')
	}
	if (typeof password !== 'string' || !password || password.length > 200) {
		return fail('Please enter a password of up to 200 characters.')
	}

	const created = await sql`
		INSERT INTO users (email, password_hash, user_name)
		VALUES (${email}, ${await hashPassword(password)}, ${userName})
		ON CONFLICT (email) DO NOTHING
		RETURNING id
	`
	if (created.length === 0) {
		return fail('You already have an account with this email address.', 409)
	}
	return ok('Signup Successful')
})
