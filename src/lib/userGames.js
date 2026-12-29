import {sql} from '@/lib/db.js'
import {cleanText, fail, ok, parseGameId, userHandler} from '@/lib/api.js'

const LISTS = ['wishlisted_games', 'liked_games', 'owned_games']

export const addGameRoute = (list) => userHandler(async ({game_id, game_name}, user) => {
	const gameId = parseGameId(game_id)
	const gameName = cleanText(game_name, 300)
	if (!gameId || !gameName) {
		return fail('Invalid game.')
	}

	await sql`
		INSERT INTO user_games (user_id, list, game_id, game_name)
		VALUES (${user.id}, ${list}, ${gameId}, ${gameName})
		ON CONFLICT DO NOTHING
	`
	return ok('Game added')
})

export const listGamesRoute = (list) => userHandler(async (_body, user) => {
	const games = await sql`
		SELECT game_id, game_name FROM user_games
		WHERE user_id = ${user.id} AND list = ${list}
		ORDER BY added_at DESC
	`
	return ok('Games retrieved', games)
})

export const removeGameRoute = userHandler(async ({game_id, removeFrom}, user) => {
	const gameId = parseGameId(game_id)
	if (!gameId || !LISTS.includes(removeFrom)) {
		return fail('Invalid game or list.')
	}

	await sql`
		DELETE FROM user_games
		WHERE user_id = ${user.id} AND list = ${removeFrom} AND game_id = ${gameId}
	`
	return ok('Game removed')
})
