'use client'

import {use} from "react";
import styledGlobal from "@/styles/pages/global.module.css"
import CardGrid from "@/components/ui/CardGrid.jsx";

const decode = (text) => {
	try {
		return decodeURIComponent(text)
	} catch {
		return text
	}
}

export default function Search({params}) {

	const {slug} = use(params)
	const search = decode(slug)

	return (
		<div className={styledGlobal.container}>
			<h1>Searched - {`'${search}'`}</h1>
			<CardGrid query={`search=${encodeURIComponent(search)}`}/>
		</div>
	)
}
