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
	const [attempt, setAttempt] = useState(0)
	const [failed, setFailed] = useState(false)
	const columns = useColumns(cards)

	useEffect(() => {
		let ignore = false
		setFailed(false)

		fetchRawg(type)
			.then((data) => !ignore && setCards(data.results))
			.catch((error) => {
				if (!ignore) {
					console.error(error)
					setFailed(true)
				}
			})

		return () => {
			ignore = true
		}
	}, [type, attempt])

	return (
		<>
			<div className={styledGlobal.gamesGrid}>
				{columns.map((columnCards, column) => (
					<div key={column} className={styledGlobal.gamesColumn}>
						{cards.length === 0 && !failed && <SkeletonCard/>}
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
			{failed && <p>Could not load {type}.</p>}
			{failed && <LoadMore label="Try Again" onClick={() => setAttempt((n) => n + 1)}/>}
		</>
	)
}
export default CardGridX
