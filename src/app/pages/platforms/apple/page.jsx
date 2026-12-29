'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGrid from "@/components/ui/CardGrid.jsx";

export default function Apple() {
	return (
		<div className={styledGlobal.container}>
			<h1>IOS</h1>
			<CardGrid query="parent_platforms=4"/>
		</div>
	)
}
