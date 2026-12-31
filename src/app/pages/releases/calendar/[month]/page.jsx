'use client'

import {use} from "react";
import s from "@/styles/pages/global.module.css"
import Link from "next/link";
import {notFound} from "next/navigation";
import CardGrid from "@/components/ui/CardGrid.jsx";
import {getMonthDates, months} from "@/lib/helper.js";

export default function CalendarMonth({params}) {

	const {month} = use(params)
	const year = new Date().getFullYear()

	if (!months.includes(month)) {
		notFound()
	}

	return (
		<div className={s.container}>
			<h1>Release calendar - {month} {year}</h1>
			<div className={s.calendarLinks}>
				{
					months.map((name) => (
						<Link className={s.calendarLink + ' ' + (month === name ? s.calendarLinkActive : '')}
						      key={name} href={'/pages/releases/calendar/' + name}>
							{name}
						</Link>
					))
				}
			</div>
			<CardGrid query={`dates=${getMonthDates(month, year)}`}/>
		</div>
	)
}
