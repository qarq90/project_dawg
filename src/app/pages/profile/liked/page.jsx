'use client'

import ProfileTabGrid from "@/components/ui/ProfileTabGrid.jsx";

export default function LikedPage() {
	return <ProfileTabGrid url="/api/pages/post/profile/liked" type="Liked Games"/>
}
