'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGridX from "@/components/ui/CardGridX.jsx";

export default function Genres() {
	return (
		<div className={styledGlobal.container}>
			<h1>Genres</h1>
			<CardGridX type="genres"/>
		</div>
	)
}
