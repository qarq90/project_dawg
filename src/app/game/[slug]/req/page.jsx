'use client'

import {use} from "react";
import styledDetails from "@/styles/pages/gameDetails.module.css";
import {ControllerIcon} from "../../../../../public/icon/ControllerIcon.jsx";
import {GameError, GameHeader} from "@/components/ui/GameHeader.jsx";
import {useGame} from "@/userStore/gameStore.js";
import {SkeletonGameNav, SkeletonGridFour, SkeletonGridOne, SkeletonTitle} from "@/components/ui/Skeleton.jsx";
import {PCIcon} from "../../../../../public/icon/PCIcon.jsx";

export default function Requirements({params}) {

	const {slug} = use(params)
	const {game: gameDetails, failed} = useGame(slug)

	if (failed) {
		return <GameError/>
	}

	if (gameDetails === null) {
		return (
			<div className={styledDetails.container}>
				<SkeletonTitle/>
				<SkeletonGameNav/>
				<SkeletonGridFour/>
				<SkeletonGridOne/>
			</div>
		)
	}

	return (
		<GameHeader game={gameDetails} slug={slug}>
				<div className={styledDetails.gameDetails}>
					<div className={styledDetails.gameDescription}>
						<div>
							<h3><ControllerIcon/> Platforms</h3>
							<div className={styledDetails.attributeValue}>
								{gameDetails.parent_platforms?.map(platform => (
									<span key={platform.platform.id}>{platform.platform.name}</span>
								))}
							</div>
						</div>
						<div>
							<h3><PCIcon/> PC Requirements</h3>
							<div className={styledDetails.attributeValue}>
				                <span>
				                  <a href={`https://www.pcgamebenchmark.com/${gameDetails.slug}-system-requirements`}
				                     target='_blank' rel="noopener noreferrer">
				                    See PC Requirements
				                  </a>
				                </span>
							</div>
						</div>
					</div>
				</div>
		</GameHeader>
	)
}
