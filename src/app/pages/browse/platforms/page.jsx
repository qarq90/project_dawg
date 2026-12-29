'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGridX from "@/components/ui/CardGridX.jsx";

export default function Platforms() {
	return (
		<div className={styledGlobal.container}>
			<h1>Platforms</h1>
			<CardGridX type="platforms"/>
		</div>
	)
}
