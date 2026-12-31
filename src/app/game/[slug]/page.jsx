'use client'

import {use, useState} from "react";
import styledDetails from "@/styles/pages/gameDetails.module.css";
import {GenreIcon} from "../../../../public/icon/GenreIcon.jsx";
import {ControllerIcon} from "../../../../public/icon/ControllerIcon.jsx";
import {CalendarIcon} from "../../../../public/icon/CalendarIcon.jsx";
import {DevelopersIcon} from "../../../../public/icon/DevelopersIcon.jsx";
import {PublisherIcon} from "../../../../public/icon/PublisherIcon.jsx";
import {HashtagIcon} from "../../../../public/icon/HashtagIcon.jsx";
import {UserIcon} from "../../../../public/icon/UserIcon.jsx";
import {ReviewIcon} from "../../../../public/icon/ReviewIcon.jsx";
import {GameError, GameHeader} from "@/components/ui/GameHeader.jsx";
import {useGame} from "@/userStore/gameStore.js";
import {
	SkeletonDescription,
	SkeletonGameNav,
	SkeletonGridFour,
	SkeletonGridOne,
	SkeletonGridTwelve,
	SkeletonGridTwo,
	SkeletonTitle,
	SkeletonTrailer
} from "@/components/ui/Skeleton.jsx";
import {capitalize, countPreviewParagraphs, formatDate, formatNumber, toParagraphs} from "@/lib/helper.js";

export default function AboutGame({params}) {

	const {slug} = use(params)
	const [showAll, setShowAll] = useState(false)
	const {game: gameDetails, failed} = useGame(slug)

	if (failed) {
		return <GameError/>
	}

	const paragraphs = toParagraphs(gameDetails?.description_raw)
	const previewCount = countPreviewParagraphs(paragraphs)

	return (
		<>
			{gameDetails === null ?
				<div className={styledDetails.container}>
					<SkeletonTitle/>
					<SkeletonGameNav/>
					<SkeletonDescription/>
					<SkeletonTrailer/>
					<SkeletonDescription/>
					<SkeletonGridOne/>
					<SkeletonGridTwo/>
					<SkeletonGridOne/>
					<SkeletonGridFour/>
					<SkeletonGridOne/>
					<SkeletonGridOne/>
					<SkeletonGridOne/>
					<SkeletonGridTwelve/>
				</div> :
				<GameHeader game={gameDetails} slug={slug}>
						<div className={styledDetails.gameDesc}>
							{paragraphs.slice(0, showAll ? undefined : previewCount).map((paragraph, index) => (
								<p key={index}>{paragraph}</p>
							))}
							{paragraphs.length > previewCount &&
								<button aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>
									{showAll ? 'Read less' : 'Read more'}
								</button>
							}
						</div>
						<div className={styledDetails.gameDetails}>
							<div className={styledDetails.gameDescription}>
								<div>
									{
										gameDetails?.genres?.length !== 0 ?
											<>
												<h3><GenreIcon/> Genre</h3>
												<div className={styledDetails.attributeValue}>
													{gameDetails?.genres?.map(genre => (
														<span key={genre.id}> {genre.name}</span>
													))}
												</div>
											</> : <></>
									}
								</div>
								<div>
									<h3><ControllerIcon/> Platforms</h3>
									<div className={styledDetails.attributeValue}>
										{gameDetails?.parent_platforms?.map(platform => (
											<span key={platform.platform.id}>{platform.platform.name}</span>
										))}
									</div>
								</div>
								<div>
									<h3><UserIcon/> Age</h3>
									{
										gameDetails?.esrb_rating ?
											<div className={styledDetails.attributeValue}>
												<span>{gameDetails?.esrb_rating?.name}</span>
											</div>
											:
											<div className={styledDetails.notThere}>
												<div className={styledDetails.attributeValue}>
													<span>NO ESRB RATING YET</span>
												</div>
											</div>
									}
								</div>
								<div>
									<h3><ReviewIcon/> Rating</h3>
									<div className={styledDetails.detailsGrid}>

										{
											gameDetails?.rating ?
												<>
													{gameDetails?.ratings.map((rating, index) => (
														<div className={styledDetails.attributeValue} key={index}>
															<span>{capitalize(rating.title)}: </span>
															<span>{formatNumber(rating.count)}</span>
														</div>
													))}
												</> :
												<div className={styledDetails.notThere}>
													<div className={styledDetails.attributeValue}>
														<span>NO RATING YET</span>
													</div>
												</div>
										}
									</div>
								</div>
								<div>
									<h3><CalendarIcon/> Released Date</h3>
									{
										gameDetails?.released ?
											<>
												<div className={styledDetails.attributeValue}>
						                          <span
							                          className={styledDetails.gameDescription}>{formatDate(gameDetails.released)}
						                          </span>
												</div>
											</> :
											<div className={styledDetails.notThere}>
												<div className={styledDetails.attributeValue}>
						                          <span
							                          className={styledDetails.gameDescription}>NO RELEASE DATE YET
						                          </span>
												</div>
											</div>
									}
								</div>
								<div>
									<h3><DevelopersIcon/> Developed By</h3>
									<div className={styledDetails.attributeValue}>
										{gameDetails?.developers?.slice(0, 1).map(developer => (
											<span key={developer.id}>{developer.name} </span>
										))}
									</div>
								</div>
								<div>
									<h3><PublisherIcon/> Published By</h3>
									<div className={styledDetails.attributeValue}>
										{gameDetails?.publishers?.map(publisher => (
											<span key={publisher.id}>{publisher.name}</span>
										))}
									</div>
								</div>
								<div>
									<h3><HashtagIcon/> Tags</h3>
									{
										gameDetails?.tags?.length !== 0 ?
											<div className={styledDetails.attributeValue}
											     id={styledDetails.tagValues}>
												{gameDetails?.tags?.slice(0, 12).map(tag => (
													<span key={tag.id}>{tag.name}</span>
												))}
											</div> :
											<div className={styledDetails.notThere}>
												<div className={styledDetails.attributeValue}>
						                          <span
							                          className={styledDetails.gameDescription}>NO TAGS YET
						                          </span>
												</div>
											</div>
									}
								</div>
							</div>
						</div>
				</GameHeader>
			}
		</>
	)
}
