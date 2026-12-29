'use client'

import ProfileTabGrid from "@/components/ui/ProfileTabGrid.jsx";

export default function WishlistPage() {
	return <ProfileTabGrid url="/api/pages/post/profile/wishlist" type="Wishlisted Games"/>
}
