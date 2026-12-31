'use client'

import {use, useEffect, useState} from "react";
import {notFound} from "next/navigation";
import styledGlobal from "@/styles/pages/global.module.css"
import CardGrid from "@/components/ui/CardGrid.jsx";
import {fetchRawg} from "@/lib/rawg.js";

const types = ['creators', 'developers', 'genres', 'platforms', 'publishers', 'stores', 'tags']

// Games for one genre, store, developer, etc.
export default function BrowseGames({params}) {

	const {type, id} = use(params)
	const isValid = types.includes(type) && /^\d+$/.test(id)

	const [name, setName] = useState('')

	useEffect(() => {
		if (!isValid) {
			return
		}
		fetchRawg(`${type}/${id}`)
			.then((data) => setName(data.name))
			.catch((error) => console.error(error))
	}, [type, id, isValid])

	if (!isValid) {
		notFound()
	}

	return (
		<div className={styledGlobal.container}>
			<h1>{name || 'Games'}</h1>
			<CardGrid query={`${type}=${id}`}/>
		</div>
	)
}
