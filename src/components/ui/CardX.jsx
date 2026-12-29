'use client'

import s from "@/styles/ui/cardx.module.css"
import Link from "next/link";
import {formatNumber} from "@/lib/helper.js";

export const CardX = (props) => {

	const {
		name,
		href,
		image,
		count,
		items,
	} = props

	const ellipsis = (str, n = 20) => {
		return str.length > n ? str.substr(0, n - 1) + "..." : str
	}

	return (
		<div
			className={s.card}
			style={{
				backgroundImage: `linear-gradient(rgba(32, 32, 32, 0.5), rgb(32, 32, 32) 70%), url("${image}")`
			}}
		>
			<div className={s.cardTop}>
				<div className={s.cardText}>
					<Link href={href}>{name}</Link>
				</div>
			</div>
			<div className={s.cardBottom}>
				<div className={s.popItemTitle}>
					<div className={s.popItemTitleText}>Popular Items</div>
					<div className={s.popItemCount}>{formatNumber(count)}</div>
				</div>
				<div className={s.popItems}>
					{
						items?.slice(0, 3).map((item, index) => {
							return (
								<div className={s.popItem} key={index}>
									<Link href={`/game/${item.slug}`}
									      className={s.popItemLink}>{ellipsis(item.name)}</Link>
									<div className={s.popItemCount}>{formatNumber(item.added)} <span
										className={s.userIcon}></span>
									</div>
								</div>
							)
						})
					}
				</div>
			</div>
		</div>
	)
}
