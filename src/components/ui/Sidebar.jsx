'use client'

import styledSidebar from "@/styles/ui/sidebar.module.css"
import {sidebarBrowse, sidebarGenres, sidebarNewReleases, sidebarPlatforms, sidebarTop} from "@/lib/sidebarObj";
import Link from "next/link";
import {useEffect} from "react";
import {FaTimes} from "react-icons/fa";
import {usePathname} from "next/navigation";

export const Sidebar = ({isOpen, onClose}) => {

	const pathname = usePathname()

	// The calendar has a page per month; highlight its link on all of them.
	const currentPage = pathname.startsWith('/pages/releases/calendar') ? '/pages/releases/calendar' : pathname

	useEffect(() => {
		if (!isOpen) {
			return
		}
		const closeOnEscape = (event) => event.key === 'Escape' && onClose()
		window.addEventListener('keydown', closeOnEscape)
		return () => window.removeEventListener('keydown', closeOnEscape)
	}, [isOpen, onClose])

	// Also closes the menu when the link goes to the current page.
	const closeOnLink = (event) => {
		if (event.target.closest('a')) {
			onClose()
		}
	}

	return (
		<>
		{isOpen && <div className={styledSidebar.backdrop} onClick={onClose}/>}
		<div
			className={styledSidebar.sidebarContainer + ' ' + (isOpen ? styledSidebar.open : '')}
			onClick={closeOnLink}
		>
			<button className={styledSidebar.closeButton} onClick={onClose} aria-label="Close menu">
				<FaTimes/>
			</button>
			<ul className={styledSidebar.sidebarUL}>
				<Link className={styledSidebar.linkHeader} href="/">Home</Link>
			</ul>
			<ul className={styledSidebar.sidebarUL}>
				<h1 className={styledSidebar.linkHeader}>New Releases</h1>
				{
					sidebarNewReleases.map((link, index) => (
						<Link
							className={link.path === currentPage ? styledSidebar.currentLink : styledSidebar.styledSidebarLink}
							key={index}
							href={link.path}
						>
							{link.icon}
							{link.label}
						</Link>
					))
				}
			</ul>
			<ul className={styledSidebar.sidebarUL}>
				<h1 className={styledSidebar.linkHeader}>Top</h1>
				{
					sidebarTop.map((link, index) => (
						<Link
							className={link.path === currentPage ? styledSidebar.currentLink : styledSidebar.styledSidebarLink}
							key={index}
							href={link.path}
						>
							{link.icon}
							{link.label}
						</Link>
					))
				}
			</ul>
			<ul className={styledSidebar.sidebarUL}>
				<h1 className={styledSidebar.linkHeader}>Browse</h1>
				{
					sidebarBrowse.map((link, index) => (
						<Link
							className={link.path === currentPage ? styledSidebar.currentLink : styledSidebar.styledSidebarLink}
							key={index}
							href={link.path}
						>
							{link.icon}
							{link.label}
						</Link>
					))
				}
			</ul>
			<ul className={styledSidebar.sidebarUL}>
				<h1 className={styledSidebar.linkHeader}>Platforms</h1>
				{
					sidebarPlatforms.map((link, index) => (
						<Link
							className={link.path === currentPage ? styledSidebar.currentLink : styledSidebar.styledSidebarLink}
							key={index}
							href={link.path}
						>
							{link.icon}
							{link.label}
						</Link>
					))
				}
			</ul>
			<ul className={styledSidebar.sidebarUL}>
				<h1 className={styledSidebar.linkHeader}>Genres</h1>
				{
					sidebarGenres.map((link, index) => (
						<Link
							className={link.path === currentPage ? styledSidebar.currentLink : styledSidebar.styledSidebarLink}
							key={index}
							href={link.path}
						>
							{link.icon}
							{link.label}
						</Link>
					))
				}
			</ul>
		</div>
		</>
	)
}
