'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGrid from "@/components/ui/CardGrid.jsx";

export default function RPG() {
	return (
		<div className={styledGlobal.container}>
			<h1>RPG</h1>
			<CardGrid query="genres=5"/>
		</div>
	)
}
