"use client"

import styledGlobal from "@/styles/pages/global.module.css";
import {useEffect, useState} from "react";
import {SkeletonCard} from "@/components/ui/Skeleton";
import {CardX} from "@/components/ui/CardX.jsx";
import {LoadMore} from "@/components/ui/LoadMore.jsx";
import {useColumns} from "@/lib/useColumns.js";
import {fetchRawg} from "@/lib/rawg.js";

const CardGridX = ({type}) => {

	const [cards, setCards] = useState([])
	const [page, setPage] = useState(1)
	const [attempt, setAttempt] = useState(0)
	const [hasNext, setHasNext] = useState(false)
	const [state, setState] = useState('loading')
	const columns = useColumns(cards)

	useEffect(() => {
		let ignore = false

		fetchRawg(type, `page=${page}`)
			.then((data) => {
				if (ignore) {
					return
				}
				setCards((previous) => {
					const ids = new Set(previous.map((card) => card.id))
					return [...previous, ...data.results.filter((card) => !ids.has(card.id))]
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
	}, [type, page, attempt])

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
				{columns.map((columnCards, column) => (
					<div key={column} className={styledGlobal.gamesColumn}>
						{cards.length === 0 && state === 'loading' && <SkeletonCard/>}
						{columnCards.map((card) => (
							<CardX
								key={card.id}
								href={`/pages/browse/${type}/${card.id}`}
								image={card.background_image || card.image || card.image_background}
								name={card.name}
								items={card.games}
								count={card.games_count}
							/>
						))}
					</div>
				))}
			</div>
			{state === 'error' && <p>Could not load {type}.</p>}
			{state === 'error' && <LoadMore label="Try Again" onClick={retry}/>}
			{state !== 'error' && hasNext &&
				<LoadMore disabled={state === 'loading'} onClick={loadMore}/>}
		</>
	)
}
export default CardGridX
