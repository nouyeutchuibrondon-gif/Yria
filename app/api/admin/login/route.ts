import { NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"

const ADMIN_USERNAME = "bruns"
const ADMIN_PASSWORD = "brAndOn28"

export async function POST(request: NextRequest) {
    try {
        const { username, password } = await request.json()

        if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
            // Create a simple session token
            const sessionToken = Buffer.from(`${username}:${Date.now()}`).toString('base64')
            
            // Set cookie
            cookies().set('admin-session', sessionToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 60 * 60 * 24 * 7, // 7 days
                path: '/'
            })

            return NextResponse.json({ success: true })
        } else {
            return NextResponse.json(
                { error: "Invalid credentials" },
                { status: 401 }
            )
        }
    } catch (error) {
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        )
    }
}
