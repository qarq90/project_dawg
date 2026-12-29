'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGrid from "@/components/ui/CardGrid.jsx";

export default function Racing() {
	return (
		<div className={styledGlobal.container}>
			<h1>Racing</h1>
			<CardGrid query="genres=1"/>
		</div>
	)
}
