'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGrid from "@/components/ui/CardGrid.jsx";
import {lastYearDates} from "@/lib/helper.js";

export default function Popular() {
	return (
		<div className={styledGlobal.container}>
			<h1>Popular last year</h1>
			<CardGrid query={`dates=${lastYearDates()}&ordering=-rating,-metacritic`}/>
		</div>
	)
}
