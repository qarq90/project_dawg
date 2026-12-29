'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGrid from "@/components/ui/CardGrid.jsx";

export default function Playstation() {
	return (
		<div className={styledGlobal.container}>
			<h1>Playstation</h1>
			<CardGrid query="parent_platforms=2"/>
		</div>
	)
}
