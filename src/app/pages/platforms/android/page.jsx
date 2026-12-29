'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGrid from "@/components/ui/CardGrid.jsx";

export default function Android() {
	return (
		<div className={styledGlobal.container}>
			<h1>Android</h1>
			<CardGrid query="parent_platforms=8"/>
		</div>
	)
}
