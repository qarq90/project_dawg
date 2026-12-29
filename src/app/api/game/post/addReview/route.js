import {cleanText, fail, ok, parseGameId, userHandler} from '@/lib/api.js'
import {sql} from '@/lib/db.js'

export const POST = userHandler(async ({game_id, review_string}, user) => {
	const gameId = parseGameId(game_id)
	const review = cleanText(review_string, 5000)
	if (!gameId || !review) {
		return fail('Please write a review of up to 5000 characters.')
	}

	const [created] = await sql`
		INSERT INTO reviews (user_id, game_id, review_string)
		VALUES (${user.id}, ${gameId}, ${review})
		RETURNING id, review_string
	`
	return ok('Review added successfully.', {...created, author_name: user.user_name})
})
