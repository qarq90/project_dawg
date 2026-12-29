'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGrid from "@/components/ui/CardGrid.jsx"

export default function Home() {
	return (
		<div className={styledGlobal.container}>
			<h1>Home</h1>
			<CardGrid/>
		</div>
	)
}
