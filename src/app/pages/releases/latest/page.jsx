'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGrid from "@/components/ui/CardGrid.jsx";
import {last30Days} from "@/lib/helper.js";

export default function Latest() {
	return (
		<div className={styledGlobal.container}>
			<h1>Last 30 days</h1>
			<CardGrid query={`dates=${last30Days()}`}/>
		</div>
	)
}
