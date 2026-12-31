'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGrid from "@/components/ui/CardGrid.jsx";
import {pastYearDates} from "@/lib/helper.js";

// RAWG can only sort by rating alone, which puts games with a few ratings first.
// So take the year's most added games and rank those by rating.
const byRating = (games) => games
	.filter((game) => game.ratings_count >= 20)
	.sort((a, b) => b.rating - a.rating)

export default function Year() {
	return (
		<div className={styledGlobal.container}>
			<h1>Best of the year</h1>
			<CardGrid
				query={`dates=${pastYearDates()}&ordering=-added&page_size=40`}
				arrange={byRating}
				showLoadMore={false}
			/>
		</div>
	)
}
