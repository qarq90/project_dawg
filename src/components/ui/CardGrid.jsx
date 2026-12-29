"use client"

import styledGlobal from "@/styles/pages/global.module.css";
import {Card} from "@/components/ui/Card";
import {useEffect, useState} from "react";
import {SkeletonCard} from "@/components/ui/Skeleton";
import {LoadMore} from "@/components/ui/LoadMore.jsx";
import {useColumns} from "@/lib/useColumns.js";
import {fetchRawg} from "@/lib/rawg.js";

const Grid = ({query, showLoadMore}) => {

	const [cards, setCards] = useState([])
	const [page, setPage] = useState(1)
	const [attempt, setAttempt] = useState(0)
	const [hasNext, setHasNext] = useState(false)
	const [state, setState] = useState('loading')
	const columns = useColumns(cards)

	useEffect(() => {
		let ignore = false
		setState('loading')

		fetchRawg('games', `${query ? `${query}&` : ''}page=${page}`)
			.then((data) => {
				if (ignore) {
					return
				}
				setCards((previous) => {
					const ids = new Set(previous.map((game) => game.id))
					return [...previous, ...data.results.filter((game) => !ids.has(game.id))]
				})
				setHasNext(Boolean(data.next))
				setState('ready')
			})
			.catch((error) => {
				if (!ignore) {
					console.error(error)
					setState('error')
				}
			})

		return () => {
			ignore = true
		}
	}, [query, page, attempt])

	return (
		<>
			<div className={styledGlobal.gamesGrid}>
				{columns.map((games, column) => (
					<div key={column} className={styledGlobal.gamesColumn}>
						{cards.length === 0 && state === 'loading' && <SkeletonCard/>}
						{games.map((game) => (
							<Card key={game.id} game={game}/>
						))}
					</div>
				))}
			</div>
			{state === 'ready' && cards.length === 0 && <p>No games found.</p>}
			{state === 'error' && <p>Could not load games.</p>}
			{state === 'error' && <LoadMore label="Try Again" onClick={() => setAttempt((n) => n + 1)}/>}
			{state !== 'error' && showLoadMore && hasNext &&
				<LoadMore disabled={state === 'loading'} onClick={() => setPage((n) => n + 1)}/>}
		</>
	)
}

// The key restarts the grid from page 1 when the query changes.
const CardGrid = ({query = '', showLoadMore = true}) => (
	<Grid key={query} query={query} showLoadMore={showLoadMore}/>
)

export default CardGrid
