'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGridX from "@/components/ui/CardGridX.jsx";

export default function Creators() {
	return (
		<div className={styledGlobal.container}>
			<h1>Creators</h1>
			<CardGridX type="creators"/>
		</div>
	)
}
