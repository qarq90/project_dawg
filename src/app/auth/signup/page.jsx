'use client'

import styledAuth from '@/styles/auth/auth.module.css'
import Link from "next/link"
import {useRouter} from "next/navigation"
import {emailRegex, MIN_PASSWORD_LENGTH, showCustomToast} from "@/lib/helper.js"
import {useRef, useState} from "react"
import {Toast} from "primereact/toast"
import {post} from "@/lib/post.js"

const Page = () => {

	const router = useRouter()

	const toastRef = useRef()

	const [username, setUsername] = useState("")
	const [email, setEmail] = useState("")
	const [password, setPassword] = useState("")
	const [isSubmitting, setIsSubmitting] = useState(false)

	async function signupHandler(e) {

		e.preventDefault()

		if (email === "" || password === "" || username === "") {
			showCustomToast("error", "Please fill in all required fields.", toastRef)
			return
		}

		if (!emailRegex.test(email)) {
			showCustomToast("error", "Valid email address format is yourname@example.com.", toastRef)
			return
		}

		if (password.length < MIN_PASSWORD_LENGTH) {
			showCustomToast("error", `Your password needs at least ${MIN_PASSWORD_LENGTH} characters.`, toastRef)
			return
		}

		setIsSubmitting(true)
		const data = await post(`/api/auth/post/signup`, {
			email_id: email,
			password: password,
			user_name: username,
		})

		if (data.status) {
			router.push("/auth/login")
		} else {
			setIsSubmitting(false)
			showCustomToast("error", data.message, toastRef)
		}
	}

	return (
		<>
			<div className={styledAuth.authOverlay + ' ' + styledAuth.signup}>
			</div>
			<div className={styledAuth.authFormDiv}>
				<h2 className={styledAuth.authHeading}>Sign up</h2>
				<form id="signup-form" method="post" noValidate onSubmit={signupHandler}>
					<div className={styledAuth.inputOne}>
						<input
							className={styledAuth.inputField}
							type="text"
							maxLength={50}
							placeholder="Username"
							name="username"
							onChange={(e) => setUsername(e.target.value)}
							value={username}/>
					</div>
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
							autoComplete="new-password"
							placeholder={`Create a Password (${MIN_PASSWORD_LENGTH}+ characters)`}
							name="password"
							onChange={(e) => setPassword(e.target.value)}
							value={password}/>
					</div>
					<button
						className={styledAuth.button + ' ' + styledAuth.buttonFill + ' ' + styledAuth.buttonMedium}
						type="submit"
						disabled={isSubmitting}
					>
						Sign up
					</button>
				</form>
				<div className={styledAuth.pageAdditional}>
					<Link href="/auth/login">
						Already have an account? Login.
					</Link>
				</div>
			</div>
			<Toast ref={toastRef} position="top-right"/>
		</>
	)
}

export default Page
