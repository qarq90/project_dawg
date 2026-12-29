'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGridX from "@/components/ui/CardGridX.jsx";

export default function Stores() {
	return (
		<div className={styledGlobal.container}>
			<h1>Stores</h1>
			<CardGridX type="stores"/>
		</div>
	)
}
