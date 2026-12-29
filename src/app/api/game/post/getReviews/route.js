import {fail, handler, ok, parseGameId} from '@/lib/api.js'
import {sql} from '@/lib/db.js'

export const POST = handler(async ({game_id}) => {
	const gameId = parseGameId(game_id)
	if (!gameId) {
		return fail('Invalid game.')
	}

	const reviews = await sql`
		SELECT reviews.id, reviews.review_string, users.user_name AS author_name
		FROM reviews JOIN users ON users.id = reviews.user_id
		WHERE reviews.game_id = ${gameId}
		ORDER BY reviews.created_at DESC
		LIMIT 100
	`
	return ok('Reviews retrieved', reviews)
})
