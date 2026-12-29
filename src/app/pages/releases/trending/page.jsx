'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGrid from "@/components/ui/CardGrid.jsx";

export default function Trending() {
	return (
		<div className={styledGlobal.container}>
			<h1>Trending</h1>
			<CardGrid query="ordering=-rating"/>
		</div>
	)
}
