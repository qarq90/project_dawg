'use client';

import styledDetails from "@/styles/pages/gameDetails.module.css";
import {UserIcon} from "../../../../../public/icon/UserIcon.jsx";
import {use, useEffect, useRef, useState} from "react";
import {ReviewIcon} from "../../../../../public/icon/ReviewIcon.jsx";
import {capitalize, formatNumber, initials, showCustomToast, toPlainExcerpt} from "@/lib/helper.js";
import {CalendarIcon} from "../../../../../public/icon/CalendarIcon.jsx";
import {GameError, GameHeader} from "@/components/ui/GameHeader.jsx";
import {useGame} from "@/userStore/gameStore.js";
import {fetchRawg} from "@/lib/rawg.js";
import {post} from "@/lib/post.js";
import Link from "next/link";
import {FaPlus} from "react-icons/fa";
import {BarChartIcon} from "../../../../../public/icon/BarChartIcon.jsx";
import useUserStore from "@/userStore/userStore.js";
import {Toast} from "primereact/toast";

const Review = ({author, text}) => (
	<div className={styledDetails.reviewValue}>
		<h4>
			<div className={styledDetails.usernameAccordian}>{initials(author)}</div>
			{author}
		</h4>
		<span>{text}</span>
	</div>
)

// RAWG doesn't moderate reviews. Spam accounts have no games in their library,
// so only keep reviews by real players and those imported from Steam.
const isGenuine = (review) => review.is_external || review.user?.games_count > 0

export default function Reviews({params}) {

	const {slug} = use(params)
	const toastRef = useRef()

	const {game: gameDetails, failed} = useGame(slug)
	const {userEmail} = useUserStore()

	const [inputReview, setInputReview] = useState("")
	const [rawgReviews, setRawgReviews] = useState([])
	const [ownReviews, setOwnReviews] = useState([])
	const [isSubmitting, setIsSubmitting] = useState(false)

	const gameId = gameDetails?.id

	useEffect(() => {
		if (!gameId) {
			return
		}
		let ignore = false

		fetchRawg(`games/${gameId}/reviews`)
			.then((data) => !ignore && setRawgReviews(data.results.filter(isGenuine).slice(0, 6)))
			.catch((error) => console.error(error))

		post(`/api/game/post/getReviews`, {game_id: gameId})
			.then((data) => !ignore && data.status && setOwnReviews(data.result))

		return () => {
			ignore = true
		}
	}, [gameId])

	if (failed) {
		return <GameError/>
	}

	if (gameDetails === null) {
		return <div className={styledDetails.container}>Loading...</div>
	}

	async function reviewHandler() {
		if (!inputReview.trim()) {
			return
		}

		setIsSubmitting(true)
		const data = await post(`/api/game/post/addReview`, {
			game_id: gameId,
			review_string: inputReview,
		})
		setIsSubmitting(false)

		if (data.status) {
			setOwnReviews((previous) => [data.result, ...previous])
			setInputReview("")
		}
		showCustomToast(data.status ? "success" : "error", data.message, toastRef)
	}

	return (
		<>
			<GameHeader game={gameDetails} slug={slug}>
				<div className={styledDetails.gameDetails}>
					<div className={styledDetails.gameDescription}>
						<div>
							<h3><BarChartIcon/> Overall Rating</h3>
							{
								gameDetails?.rating ?
									<div className={styledDetails.attributeValue}>
										<span>Overall : {(gameDetails.rating * 2).toFixed(1)} / 10</span>
									</div> :
									<div className={styledDetails.notThere}>
										<div className={styledDetails.attributeValue}>
											<span>NO RATING YET</span>
										</div>
									</div>
							}
						</div>
						<div>
							<h3><CalendarIcon/> Players Ratings</h3>
							<div className={styledDetails.detailsGrid}>
								{
									gameDetails.ratings?.length > 0 ?
										<>
											{gameDetails.ratings.map((rating, index) => (
												<div className={styledDetails.attributeValue} key={index}>
													<span>{capitalize(rating.title)} : </span>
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
							<h3><UserIcon/> Players Played</h3>
							<div id={styledDetails.tagValues}>
								{Object.entries(gameDetails.added_by_status ?? {}).map(([key, value]) => (
									<div className={styledDetails.attributeValue} key={key}>
										<span>{capitalize(key)} : </span>
										<span>{formatNumber(value)}</span>
									</div>
								))}
							</div>
						</div>
						<div>
							<h3><ReviewIcon/> Reviews</h3>
							<div className={styledDetails.reviewGrid}>
								{rawgReviews.length + ownReviews.length === 0 &&
									<div className={styledDetails.attributeValue}>
										<span>NO REVIEWS YET</span>
									</div>
								}
								{ownReviews.map((review) => (
									<Review key={`own_${review.id}`} author={review.author_name}
									        text={review.review_string}/>
								))}
								{rawgReviews.map((review) => (
									<Review key={review.id} author={review.user?.username ?? 'Anonymous'}
									        text={toPlainExcerpt(review.text)}/>
								))}
							</div>
						</div>
						<div className={styledDetails.reviewContainer}>
							<h3><FaPlus/> Add a Review</h3>
							{userEmail ?
								<>
									<textarea
										value={inputReview}
										maxLength={5000}
										onChange={(e) => setInputReview(e.target.value)}
										placeholder="Type your Review here..."/>
									<button onClick={reviewHandler} disabled={isSubmitting}>Submit</button>
								</> :
								<p><Link href="/auth/login">Log in to add a review</Link></p>
							}
						</div>
					</div>
				</div>
			</GameHeader>
			<Toast ref={toastRef} position="top-right"/>
		</>
	);
}
