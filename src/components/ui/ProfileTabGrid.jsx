'use client'

import styledGlobal from "@/styles/pages/global.module.css";
import styledProfile from '@/styles/pages/profile.module.css'
import {useEffect, useRef, useState} from "react";
import {Toast} from "primereact/toast";
import ProfileNav from "@/components/ui/ProfileNav.jsx";
import {Card} from "@/components/ui/Card.jsx";
import {SkeletonCard} from "@/components/ui/Skeleton.jsx";
import ErrorCard from "@/components/ui/ErrorCard.jsx";
import {initials, showCustomToast} from "@/lib/helper.js";
import {post} from "@/lib/post.js";
import {useColumns} from "@/lib/useColumns.js";
import {fetchRawg} from "@/lib/rawg.js";
import useUserStore from "@/userStore/userStore.js";

const listNames = {
	'/api/pages/post/profile/liked': 'liked_games',
	'/api/pages/post/profile/owned': 'owned_games',
	'/api/pages/post/profile/wishlist': 'wishlisted_games',
}

export default function ProfileTabGrid({url, type}) {

	const toastRef = useRef()

	const {userName} = useUserStore()

	const [games, setGames] = useState([]);
	const [error, setError] = useState('');
	const [isFetching, setIsFetching] = useState(true);
	const columns = useColumns(games);

	useEffect(() => {
		let ignore = false

		async function loadGames() {
			const data = await post(url)
			if (!data.status) {
				return {games: [], error: data.message}
			}

			const results = await Promise.allSettled(
				data.result.map((game) => fetchRawg(`games/${game.game_id}`))
			)
			const loaded = results.filter((r) => r.status === 'fulfilled').map((r) => r.value)
			const missing = results.length - loaded.length
			return {games: loaded, error: missing ? `${missing} of your games could not be loaded.` : ''}
		}

		loadGames().then((loaded) => {
			if (!ignore) {
				setGames(loaded.games)
				setError(loaded.error)
				setIsFetching(false)
			}
		})

		return () => {
			ignore = true
		}
	}, [url])

	function onRemoved(removed) {
		setGames((previous) => previous.filter((game) => game.id !== removed.id))
		showCustomToast("success", `${removed.name} removed from ${type}`, toastRef)
	}

	return (
		<div className={styledGlobal.container}>
			<h1>{userName}
				<p className={styledProfile.userNameAccordian}>{initials(userName)}</p>
			</h1>
			<ProfileNav/>
			{error && <p>{error}</p>}
			<div className={styledGlobal.gamesGrid}>
				{columns.map((columnGames, column) => (
					<div key={column} className={styledGlobal.gamesColumn}>
						{isFetching && <SkeletonCard/>}
						{columnGames.map((game) => (
							<Card key={game.id} game={game} list={listNames[url]} onRemoved={onRemoved}/>
						))}
					</div>
				))}
			</div>
			{!isFetching && !error && games.length === 0 && <ErrorCard type={type}/>}
			<Toast ref={toastRef} position="top-right"/>
		</div>
	);
}
