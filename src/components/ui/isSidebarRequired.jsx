'use client'

import {useEffect, useState} from 'react'
import {usePathname} from "next/navigation";
import {Sidebar} from "@/components/ui/Sidebar";
import Nav from "@/components/ui/Nav";
import Footer from "@/components/ui/Footer";
import useUserStore from "@/userStore/userStore.js";
import {post} from "@/lib/post.js";

const IsSidebarRequired = ({children}) => {

    const pathname = usePathname()
    const isAuth = pathname.startsWith("/auth/")
    const isPublic = isAuth || pathname.startsWith("/game/")

    const {userEmail, setUser} = useUserStore()

    // Only used on small screens, where the sidebar is a slide-out menu.
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    // Close the menu after navigating.
    const [menuPathname, setMenuPathname] = useState(pathname)
    if (menuPathname !== pathname) {
        setMenuPathname(pathname)
        setIsMenuOpen(false)
    }

    // Load the logged in user once per visit, whichever page comes first.
    useEffect(() => {
        if (isAuth || userEmail) {
            return
        }
        post('/api/auth/post/fetchUser').then((data) => {
            if (data.status) {
                setUser(data.result)
            } else if (data.message === 'Not logged in.' && !isPublic) {
                // Full page load, so no cached page of the old session is reused.
                window.location.assign('/auth/login')
            }
        })
    }, [isAuth, isPublic, userEmail, setUser])

    return (
        <div className="layout">
            <Nav onOpenMenu={isAuth ? null : () => setIsMenuOpen(true)}/>
            {
                isAuth ? <div></div> : <Sidebar isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)}/>
            }
            {children}
            {!isAuth && <Footer/>}
        </div>
    )
}
export default IsSidebarRequired
