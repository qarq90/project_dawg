import {cookies} from 'next/headers'
import {fail, handler, ok} from '@/lib/api.js'
import {getCurrentUser, publicUser} from '@/lib/auth.js'
import {SESSION_COOKIE} from '@/lib/session.js'

export const POST = handler(async () => {
	const user = await getCurrentUser()
	if (!user) {
		const cookieStore = await cookies()
		cookieStore.delete(SESSION_COOKIE)
		return fail('Not logged in.', 401)
	}
	return ok('User found', publicUser(user))
})
