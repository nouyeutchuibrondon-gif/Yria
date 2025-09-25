import { cookies } from "next/headers"

// Admin session token format: base64(payload) + "." + base64(hmac)
// payload: JSON { username, iat }

const ADMIN_SECRET = process.env.ADMIN_SECRET || "dev-admin-secret-change-me"
const COOKIE_NAME = "admin-session"
const MAX_AGE = 60 * 60 * 24 * 7 // 7 days in seconds

function toBase64(u: Uint8Array | Buffer | string) {
    if (typeof u === 'string') return Buffer.from(u, 'utf8').toString('base64')
    if (Buffer.isBuffer(u)) return u.toString('base64')
    // Uint8Array
    return Buffer.from(u).toString('base64')
}

function fromBase64(s: string) {
    return Buffer.from(s, 'base64').toString()
}

async function hmacSign(message: string) {
    // Try Web Crypto (Edge runtime), otherwise use Node's crypto
        const keyData = Buffer.from(ADMIN_SECRET)
        if (typeof (globalThis as any).crypto?.subtle?.importKey === 'function') {
            const subtle = (globalThis as any).crypto.subtle
            const key = await subtle.importKey('raw', Uint8Array.from(keyData), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify'])
            const sig = await subtle.sign('HMAC', key, Uint8Array.from(Buffer.from(message)))
            return Buffer.from(sig)
        }

    // Node fallback
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const crypto = require('crypto')
        return Buffer.from(crypto.createHmac('sha256', ADMIN_SECRET).update(message).digest())
}

async function hmacVerify(message: string, signature: Buffer) {
    const expected = await hmacSign(message)
    // constant-time compare
    if (expected.length !== signature.length) return false
    let res = 0
    for (let i = 0; i < expected.length; i++) res |= expected[i] ^ signature[i]
    return res === 0
}

export async function createSessionCookieValue(username: string) {
    const payload = JSON.stringify({ username, iat: Date.now() })
    const payloadB64 = toBase64(payload)
    const sig = await hmacSign(payloadB64)
    const sigB64 = toBase64(sig)
    return `${payloadB64}.${sigB64}`
}

export async function verifySessionCookieValue(token: string) {
    try {
        const [payloadB64, sigB64] = token.split('.')
        if (!payloadB64 || !sigB64) return null
        const sig = Buffer.from(sigB64, 'base64')
        const ok = await hmacVerify(payloadB64, sig)
        if (!ok) return null
        const payload = JSON.parse(fromBase64(payloadB64))
        return payload
    } catch (err) {
        return null
    }
}

export async function isAuthenticated(): Promise<boolean> {
    try {
        const sessionCookie = cookies().get(COOKIE_NAME)
        if (!sessionCookie) return false
        const payload = await verifySessionCookieValue(sessionCookie.value)
        if (!payload) return false
        const now = Date.now()
        return typeof payload.iat === 'number' && (now - payload.iat) < MAX_AGE * 1000
    } catch (error) {
        return false
    }
}

export async function requireAuth() {
    if (!(await isAuthenticated())) {
        throw new Error('Authentication required')
    }
}
