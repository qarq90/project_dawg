"use client"

import styledGlobal from "@/styles/pages/global.module.css";
import {Card} from "@/components/ui/Card";
import {useEffect, useState} from "react";
import {SkeletonCard} from "@/components/ui/Skeleton";
import {LoadMore} from "@/components/ui/LoadMore.jsx";
import {useColumns} from "@/lib/useColumns.js";
import {fetchRawg} from "@/lib/rawg.js";

const Grid = ({query, showLoadMore, arrange}) => {

	const [cards, setCards] = useState([])
	const [page, setPage] = useState(1)
	const [attempt, setAttempt] = useState(0)
	const [hasNext, setHasNext] = useState(false)
	const [state, setState] = useState('loading')
	const columns = useColumns(cards)

	useEffect(() => {
		let ignore = false

		fetchRawg('games', `${query ? `${query}&` : ''}page=${page}`)
			.then((data) => {
				if (ignore) {
					return
				}
				const games = arrange ? arrange(data.results) : data.results
				setCards((previous) => {
					const ids = new Set(previous.map((game) => game.id))
					return [...previous, ...games.filter((game) => !ids.has(game.id))]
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
	}, [query, page, attempt, arrange])

	function loadMore() {
		setState('loading')
		setPage((n) => n + 1)
	}

	function retry() {
		setState('loading')
		setAttempt((n) => n + 1)
	}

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
			{state === 'error' && <LoadMore label="Try Again" onClick={retry}/>}
			{state !== 'error' && showLoadMore && hasNext &&
				<LoadMore disabled={state === 'loading'} onClick={loadMore}/>}
		</>
	)
}

// `arrange` can filter and sort each page of games. Define it outside the
// component, because a new function reloads the grid.
// The key restarts the grid from page 1 when the query changes.
const CardGrid = ({query = '', showLoadMore = true, arrange}) => (
	<Grid key={query} query={query} showLoadMore={showLoadMore} arrange={arrange}/>
)

export default CardGrid
