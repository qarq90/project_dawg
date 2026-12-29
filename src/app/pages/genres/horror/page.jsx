'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGrid from "@/components/ui/CardGrid.jsx";

export default function Horror() {
	return (
		<div className={styledGlobal.container}>
			<h1>Horror</h1>
			<CardGrid query="tags=horror"/>
		</div>
	)
}
