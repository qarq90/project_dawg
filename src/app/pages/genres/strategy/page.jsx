'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGrid from "@/components/ui/CardGrid.jsx";

export default function Strategy() {
	return (
		<div className={styledGlobal.container}>
			<h1>Strategy</h1>
			<CardGrid query="genres=10"/>
		</div>
	)
}
