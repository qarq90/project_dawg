'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGridX from "@/components/ui/CardGridX.jsx";

export default function Developers() {
	return (
		<div className={styledGlobal.container}>
			<h1>Developers</h1>
			<CardGridX type="developers"/>
		</div>
	)
}
