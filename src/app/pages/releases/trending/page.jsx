'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGrid from "@/components/ui/CardGrid.jsx";
import {lastDays} from "@/lib/helper.js";

export default function Trending() {
	return (
		<div className={styledGlobal.container}>
			<h1>Trending</h1>
			{/* Recent releases that most people added to their collection. */}
			<CardGrid query={`dates=${lastDays(90)}&ordering=-added`}/>
		</div>
	)
}
