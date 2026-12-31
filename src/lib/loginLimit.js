import {headers} from 'next/headers'
import {sql} from '@/lib/db.js'

const MAX_PER_ACCOUNT = 10
const MAX_PER_IP = 50

const clientIp = async () => {
	const headerList = await headers()
	return headerList.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
}

// Records a password attempt. Returns false when there were too many in the last
// 15 minutes. The account limit is per IP address, so a stranger can't lock
// someone else out of their account.
export async function allowPasswordAttempt(email) {
	const ip = await clientIp()

	await sql`DELETE FROM login_attempts WHERE attempted_at < now() - interval '15 minutes'`
	const recorded = await sql`
		INSERT INTO login_attempts (email, ip)
		SELECT ${email}::text, ${ip}::text
		WHERE (SELECT count(*) FROM login_attempts WHERE ip = ${ip} AND email = ${email}) < ${MAX_PER_ACCOUNT}::int
			AND (SELECT count(*) FROM login_attempts WHERE ip = ${ip}) < ${MAX_PER_IP}::int
		RETURNING id
	`
	return recorded.length > 0
}

// Call after a correct password, so only failed attempts count.
export async function clearPasswordAttempts(email) {
	await sql`DELETE FROM login_attempts WHERE ip = ${await clientIp()} AND email = ${email}`
}
