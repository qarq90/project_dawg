'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGrid from "@/components/ui/CardGrid.jsx";
import {pastYearDates} from "@/lib/helper.js";

export default function Year() {
	return (
		<div className={styledGlobal.container}>
			<h1>Best of the year</h1>
			<CardGrid query={`dates=${pastYearDates()}&ordering=-rating,-metacritic`}/>
		</div>
	)
}
