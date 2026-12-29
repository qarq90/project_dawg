'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGrid from "@/components/ui/CardGrid.jsx";

export default function XBox() {
	return (
		<div className={styledGlobal.container}>
			<h1>XBox</h1>
			<CardGrid query="parent_platforms=3"/>
		</div>
	)
}
