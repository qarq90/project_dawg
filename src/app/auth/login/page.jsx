'use client'

import styledAuth from '@/styles/auth/auth.module.css'
import Link from "next/link"
import {useRef, useState} from "react"
import {emailRegex, showCustomToast} from "@/lib/helper.js"
import {post} from "@/lib/post.js"
import {Toast} from "primereact/toast"

const Page = () => {

	const toastRef = useRef()

	const [email, setEmail] = useState("")
	const [password, setPassword] = useState("")
	const [isSubmitting, setIsSubmitting] = useState(false)

	async function loginHandler(e) {

		e.preventDefault()

		if (email === "" || password === "") {
			showCustomToast("error", "Please fill in all required fields.", toastRef)
			return
		}

		if (!emailRegex.test(email)) {
			showCustomToast("error", "Valid email address format is yourname@example.com.", toastRef)
			return
		}

		setIsSubmitting(true)
		const data = await post(`/api/auth/post/login`, {email_id: email, password: password})

		if (data.status) {
			// Full page load, so cached "please log in" redirects are not reused.
			window.location.assign("/")
		} else {
			setIsSubmitting(false)
			showCustomToast("error", data.message, toastRef)
		}
	}

	return (
		<>
			<div className={styledAuth.authOverlay + ' ' + styledAuth.login}>
			</div>
			<div className={styledAuth.authFormDiv}>
				<h2 className={styledAuth.authHeading}>Log in</h2>
				<form id="login-form" method="post" noValidate onSubmit={loginHandler}>
					<div className={styledAuth.inputOne}>
						<input
							className={styledAuth.inputField}
							type="email"
							placeholder="Email"
							name="email"
							onChange={(e) => setEmail(e.target.value)}
							value={email}/>
					</div>
					<div className={styledAuth.inputTwo}>
						<input
							className={styledAuth.inputField}
							type="password"
							placeholder="Password"
							name="password"
							onChange={(e) => setPassword(e.target.value)}
							value={password}/>
					</div>
					<button
						className={styledAuth.button + ' ' + styledAuth.buttonFill + ' ' + styledAuth.buttonMedium}
						type="submit"
						disabled={isSubmitting}
					>
						Log in
					</button>
				</form>
				<div className={styledAuth.pageAdditional}>
					<Link href="/auth/signup">
						Don&#39;t have an account? Sign up.
					</Link>
				</div>
			</div>
			<Toast ref={toastRef} position="top-right"/>
		</>
	)
}

export default Page
