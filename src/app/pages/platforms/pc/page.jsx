'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGrid from "@/components/ui/CardGrid.jsx";

export default function PC() {
	return (
		<div className={styledGlobal.container}>
			<h1>PC</h1>
			<CardGrid query="parent_platforms=1"/>
		</div>
	)
}
