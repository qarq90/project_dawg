'use client'

import {useRef, useState} from "react";
import styledGlobal from "@/styles/pages/global.module.css";
import styledProfile from "@/styles/pages/profile.module.css";
import {Toast} from "primereact/toast";
import {initials, MIN_PASSWORD_LENGTH, showCustomToast} from "@/lib/helper.js";
import ProfileNav from "@/components/ui/ProfileNav.jsx";
import {post} from "@/lib/post.js";
import {FaKey, FaMailBulk, FaUser} from "react-icons/fa";
import useUserStore from "@/userStore/userStore.js";

export default function ProfilePage() {

	const toastRef = useRef();

	const {userEmail, userName, setUser} = useUserStore()

	const [inputUsername, setInputUsername] = useState(userName);
	const [inputPassword, setInputPassword] = useState("");
	const [currentPassword, setCurrentPassword] = useState("");
	const [isSaving, setIsSaving] = useState(false);

	// The user may still be loading when this page opens.
	const [loadedUsername, setLoadedUsername] = useState(userName);
	if (loadedUsername !== userName) {
		setLoadedUsername(userName);
		setInputUsername(userName);
	}

	const editHandler = async (e) => {

		e.preventDefault();

		if (inputUsername.trim() === "") {
			showCustomToast("error", "Please enter a username.", toastRef);
			return;
		}

		if (inputPassword && inputPassword.length < MIN_PASSWORD_LENGTH) {
			showCustomToast("error", `Your new password needs at least ${MIN_PASSWORD_LENGTH} characters.`, toastRef);
			return;
		}
		if (inputPassword && !currentPassword) {
			showCustomToast("error", "Please enter your current password.", toastRef);
			return;
		}

		setIsSaving(true);
		const data = await post(`/api/pages/post/profile/update`, {
			password: inputPassword,
			current_password: currentPassword,
			user_name: inputUsername,
		});
		setIsSaving(false);

		if (data.status) {
			setUser(data.result);
			setInputPassword("");
			setCurrentPassword("");
		}
		showCustomToast(data.status ? "success" : "error", data.message, toastRef);
	};

	return (
		<div className={styledGlobal.container}>
			<h1>
				{userName}
				<p className={styledProfile.userNameAccordian}>
					{initials(userName)}
				</p>
			</h1>
			<ProfileNav/>
			<div className={styledProfile.formContainer}>
				<form onSubmit={editHandler}>
					<p className={styledProfile.formLabel}><FaMailBulk/> Email</p>
					<input
						className={styledProfile.formInput}
						value={userEmail}
						type="text"
						disabled
					/>
					<p className={styledProfile.formLabel}><FaUser/> Username</p>
					<input
						className={styledProfile.formInput}
						value={inputUsername}
						type="text"
						onChange={(e) => setInputUsername(e.target.value)}
					/>
					<p className={styledProfile.formLabel}><FaKey/> New Password</p>
					<input
						className={styledProfile.formInput}
						value={inputPassword}
						type="password"
						autoComplete="new-password"
						placeholder="Leave empty to keep your current password"
						onChange={(e) => setInputPassword(e.target.value)}
					/>
					{inputPassword &&
						<>
							<p className={styledProfile.formLabel}><FaKey/> Current Password</p>
							<input
								className={styledProfile.formInput}
								value={currentPassword}
								type="password"
								autoComplete="current-password"
								onChange={(e) => setCurrentPassword(e.target.value)}
							/>
						</>
					}
					<button
						className={
							styledProfile.button +
							" " +
							styledProfile.buttonFill +
							" " +
							styledProfile.buttonMedium
						}
						type="submit"
						disabled={isSaving}
					>
						Save Changes
					</button>
				</form>
			</div>
			<Toast ref={toastRef} position="top-right"/>
		</div>
	);
}
