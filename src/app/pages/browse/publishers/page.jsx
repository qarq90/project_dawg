'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGridX from "@/components/ui/CardGridX.jsx";

export default function Publishers() {
	return (
		<div className={styledGlobal.container}>
			<h1>Publishers</h1>
			<CardGridX type="publishers"/>
		</div>
	)
}
