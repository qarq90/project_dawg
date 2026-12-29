'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGridX from "@/components/ui/CardGridX.jsx";

export default function Tags() {
	return (
		<div className={styledGlobal.container}>
			<h1>Tags</h1>
			<CardGridX type="tags"/>
		</div>
	)
}
