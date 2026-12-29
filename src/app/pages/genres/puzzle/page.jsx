'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGrid from "@/components/ui/CardGrid.jsx";

export default function Puzzle() {
	return (
		<div className={styledGlobal.container}>
			<h1>Puzzle</h1>
			<CardGrid query="genres=7"/>
		</div>
	)
}
