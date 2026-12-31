import { AUTH_BASE_URL } from './auth'

export const REDIRECT_URI = 'http://localhost:5173/callback'

function base64url(bytes: Uint8Array) {
    return btoa(String.fromCharCode(...bytes))
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '')
}
function randomText() {
    return base64url(crypto.getRandomValues(new Uint8Array(32)))
}
export async function startAuthorize() {

    const verifier = randomText()
    const state = randomText()

    sessionStorage.setItem('pkce_verifier', verifier)
    sessionStorage.setItem('oauth_state', state)

    const hash = await crypto.subtle.digest(
        'SHA-256', new TextEncoder().encode(verifier))

    const params = new URLSearchParams({
        response_type: 'code',
        client_id: 'web',
        redirect_uri: REDIRECT_URI,
        scope: 'openid',
        state,
        code_challenge: base64url(new Uint8Array(hash)),
        code_challenge_method: 'S256',
    })

    window.location.href = `${AUTH_BASE_URL}/oauth2/authorize?${params}`
}