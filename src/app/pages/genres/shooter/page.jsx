'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGrid from "@/components/ui/CardGrid.jsx";

export default function Shooter() {
	return (
		<div className={styledGlobal.container}>
			<h1>Shooter</h1>
			<CardGrid query="genres=2"/>
		</div>
	)
}
