'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGrid from "@/components/ui/CardGrid.jsx";

export default function Adventure() {
	return (
		<div className={styledGlobal.container}>
			<h1>Adventure</h1>
			<CardGrid query="genres=3"/>
		</div>
	)
}
