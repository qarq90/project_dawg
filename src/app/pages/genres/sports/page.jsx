'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGrid from "@/components/ui/CardGrid.jsx";

export default function Sports() {
	return (
		<div className={styledGlobal.container}>
			<h1>Sports</h1>
			<CardGrid query="genres=15"/>
		</div>
	)
}
