'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGrid from "@/components/ui/CardGrid.jsx";

// Skips games that only a handful of people rated.
const wellRated = (games) => games.filter((game) => game.ratings_count >= 100).slice(0, 20)

export default function AllTime() {
	return (
		<div className={styledGlobal.container}>
			<h1>All time top 20</h1>
			<CardGrid
				query="metacritic=90,100&exclude_additions=true&ordering=-rating&page_size=40"
				arrange={wellRated}
				showLoadMore={false}
			/>
		</div>
	)
}
