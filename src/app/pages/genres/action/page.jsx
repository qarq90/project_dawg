'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGrid from "@/components/ui/CardGrid.jsx";

export default function Action() {
	return (
		<div className={styledGlobal.container}>
			<h1>Action</h1>
			<CardGrid query="genres=4"/>
		</div>
	)
}
