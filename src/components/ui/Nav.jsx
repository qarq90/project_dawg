import styledNav from '@/styles/ui/nav.module.css'
import Link from "next/link";
import {useRouter} from "next/navigation";
import {useState} from "react";
import {FaBars} from "react-icons/fa";
import {initials} from "@/lib/helper.js";
import useUserStore from "@/userStore/userStore.js";

const Nav = ({onOpenMenu}) => {

	const router = useRouter();

	const [searchedGame, setSearchedGame] = useState('')

	const {userEmail, userName} = useUserStore()

	const handleKeyDown = (event) => {
		const search = searchedGame.trim()
		if (event.key === "Enter" && search) {
			router.push(`/search/${encodeURIComponent(search)}`)
		}
	}

	return (
		<div className={`${styledNav.headerWrapper} ${styledNav.topNav}`}>
			<div className={styledNav.headerItem}>
				{onOpenMenu &&
					<button className={styledNav.menuButton} onClick={onOpenMenu} aria-label="Open menu">
						<FaBars/>
					</button>
				}
				<Link href="/"><h1>DAWG</h1></Link>
			</div>
			<div className={`${styledNav.headerItem} ${styledNav.searchItem}`}>
				<div className={styledNav.searchArea}>
					<input
						type="search"
						placeholder="Search games"
						value={searchedGame}
						onChange={(e) => setSearchedGame(e.target.value)}
						onKeyDown={handleKeyDown}
					/>
				</div>
			</div>
			<div className={styledNav.headerItem}>
				<div className={styledNav.authBtnGroup}>
					{
						userEmail ?
							<>
								<Link
									className={styledNav.userNameAccordian}
									href='/pages/profile/profile'
								>
									<p>{initials(userName)}</p>
								</Link>
								<Link href='/auth/logout'>LOG OUT</Link>
							</> :
							<>
								<Link href='/auth/login'>LOGIN</Link>
								<Link href='/auth/signup'>SIGN UP</Link>
							</>
					}
				</div>
			</div>
		</div>
	)
}
export default Nav
