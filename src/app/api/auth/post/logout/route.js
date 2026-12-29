import {handler, ok} from '@/lib/api.js'
import {destroySession} from '@/lib/auth.js'

export const POST = handler(async () => {
	await destroySession()
	return ok('Logged out')
})
