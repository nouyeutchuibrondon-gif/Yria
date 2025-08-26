import { cookies } from "next/headers"

export function isAuthenticated(): boolean {
    try {
        const sessionCookie = cookies().get('admin-session')
        
        if (!sessionCookie) {
            return false
        }

        // Basic validation - in a real app you'd want more sophisticated validation
        const sessionData = Buffer.from(sessionCookie.value, 'base64').toString()
        const [username, timestamp] = sessionData.split(':')
        
        // Check if session is valid (username matches and not expired)
        const sessionTime = parseInt(timestamp)
        const now = Date.now()
        const sevenDaysInMs = 7 * 24 * 60 * 60 * 1000
        
        return username === 'bruns' && (now - sessionTime) < sevenDaysInMs
    } catch (error) {
        return false
    }
}

export function requireAuth() {
    if (!isAuthenticated()) {
        throw new Error('Authentication required')
    }
}
