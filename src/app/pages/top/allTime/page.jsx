'use client'

import styledGlobal from "@/styles/pages/global.module.css"
import CardGrid from "@/components/ui/CardGrid.jsx";

export default function AllTime() {
	return (
		<div className={styledGlobal.container}>
			<h1>All time top 20</h1>
			<CardGrid query="ordering=-rating,-metacritic&page_size=20" showLoadMore={false}/>
		</div>
	)
}
