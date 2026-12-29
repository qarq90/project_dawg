'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGrid from "@/components/ui/CardGrid.jsx";

export default function Nintendo() {
	return (
		<div className={styledGlobal.container}>
			<h1>Nintendo</h1>
			<CardGrid query="parent_platforms=7"/>
		</div>
	)
}
