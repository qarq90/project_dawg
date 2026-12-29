"use client"
import {useEffect, useState} from 'react'
import {post} from "@/lib/post.js";

const Page = () => {

    const [error, setError] = useState('')

    useEffect(() => {
        post('/api/auth/post/logout').then((data) => {
            if (data.status) {
                // Full page load, so nothing of this user stays in memory.
                window.location.assign('/auth/login')
            } else {
                setError(data.message)
            }
        })
    }, [])

    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '50vh',
            fontSize: '1.5rem',
            fontWeight: 'bold',
        }}>
            {error || 'Logging Out...'}
        </div>
    )
}
export default Page
