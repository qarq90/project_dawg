'use client'

import styledDetails from "@/styles/pages/gameDetails.module.css";
import {use, useEffect, useState} from "react";
import {imageCaptions} from "@/lib/gameObj.js";
import {GameError, GameHeader} from "@/components/ui/GameHeader.jsx";
import {useGame} from "@/userStore/gameStore.js";
import {fetchRawg} from "@/lib/rawg.js";
import {SkeletonBanner, SkeletonGameNav, SkeletonGridImage, SkeletonTitle} from "@/components/ui/Skeleton.jsx";

export default function ScreenShot({params}) {

	const {slug} = use(params)
	const {game: gameDetails, failed} = useGame(slug)
	const [screenshots, setScreenshots] = useState(null)
	const gameId = gameDetails?.id

	useEffect(() => {
		if (!gameId) {
			return
		}
		let ignore = false
		fetchRawg(`games/${gameId}/screenshots`)
			.then((data) => !ignore && setScreenshots(data.results))
			.catch((error) => {
				console.error(error)
				if (!ignore) {
					setScreenshots([])
				}
			})
		return () => {
			ignore = true
		}
	}, [gameId])

	if (failed) {
		return <GameError/>
	}

	const isFetching = gameDetails === null || screenshots === null

	return (
		<>
			{isFetching ?
				<div className={styledDetails.container}>
					<SkeletonTitle />
					<SkeletonGameNav />
					<SkeletonBanner/>
					<SkeletonGridImage />
				</div> :
				<GameHeader game={gameDetails} slug={slug}>
						<div className={styledDetails.gameDescription}>
							<div className={styledDetails.screenshotContainer}>
								{
									gameDetails.background_image_additional ?
										<>
											<img src={gameDetails.background_image_additional} alt=""/>
											<h3>A Still from {gameDetails.name_original}</h3>
										</> :
									<></>
								}
							</div>
							<div className={styledDetails.screenshotGrid}>
								{screenshots.length === 0 ?
									<p>No images yet</p> :
									screenshots.map((screenshot, index) => (
										<div className={styledDetails.gridContainer} key={index}>
											<img src={screenshot.image} alt={`Screenshot ${index + 1}`}/>
											<h3>{imageCaptions[index % imageCaptions.length]}</h3>
										</div>
									))
								}
							</div>
						</div>
				</GameHeader>
			}
		</>
	)
}
