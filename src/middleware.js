import {NextResponse} from 'next/server'
import {SESSION_COOKIE} from '@/lib/session.js'

// Quick redirect for visitors without a session cookie. The API routes do the
// real check against the database.
export function middleware(request) {
	if (!request.cookies.has(SESSION_COOKIE)) {
		return NextResponse.redirect(new URL('/auth/login', request.url))
	}
	return NextResponse.next()
}

export const config = {
	matcher: ['/', '/pages/:path*', '/search/:path*'],
}
