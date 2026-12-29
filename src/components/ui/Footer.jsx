import Link from "next/link";
import s from "@/styles/ui/footer.module.css";
import {sidebarBrowse, sidebarNewReleases, sidebarTop} from "@/lib/sidebarObj";

const sections = [
	{title: 'New Releases', links: sidebarNewReleases},
	{title: 'Top', links: sidebarTop},
	{title: 'Browse', links: sidebarBrowse},
	{
		title: 'Your Games',
		links: [
			{label: 'Wishlist', path: '/pages/profile/wishlist'},
			{label: 'Liked', path: '/pages/profile/liked'},
			{label: 'Owned', path: '/pages/profile/owned'},
			{label: 'Profile', path: '/pages/profile/profile'},
		],
	},
]

const Footer = () => (
	<footer className={s.footer}>
		<div className={s.brand}>
			<Link href="/" className={s.logo}>DAWG</Link>
			<p>Discover games and keep track of the ones you want, like and own.</p>
		</div>
		<nav className={s.sections} aria-label="Footer">
			{sections.map((section) => (
				<div key={section.title}>
					<h2>{section.title}</h2>
					<ul className={section.links.length > 4 ? s.twoColumns : undefined}>
						{section.links.map((link) => (
							<li key={link.path}><Link href={link.path}>{link.label}</Link></li>
						))}
					</ul>
				</div>
			))}
		</nav>
		<p className={s.credit}>
			Game data and images from <a href="https://rawg.io" target="_blank" rel="noopener noreferrer">RAWG</a>
		</p>
	</footer>
)

export default Footer
