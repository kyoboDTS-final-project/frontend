import { authFetch } from './auth'
import { REDIRECT_URI } from './authorize'

let accessToken: string | null = null
let idToken: string | null = null

export function getAccessToken() {
    return accessToken
}
export function getIdToken() {
    return idToken
}
export async function exchangeCode() {
    const query = new URLSearchParams(window.location.search)
    const code = query.get('code')
    const state = query.get('state')

    const verifier = sessionStorage.getItem('pkce_verifier')
    const savedState = sessionStorage.getItem('oauth_state')

    sessionStorage.removeItem('pkce_verifier')
    sessionStorage.removeItem('oauth_state')

    if (!code || !verifier || !savedState || state !== savedState) {
        throw new Error('로그인 정보가 올바르지 않습니다.')
    }

    const response = await authFetch('/oauth2/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
            grant_type: 'authorization_code',
            client_id: 'web',
            redirect_uri: REDIRECT_URI,
            code,
            code_verifier: verifier,
        }),
    })
    if (!response.ok) {
        throw new Error('토큰을 받지 못했습니다.')
    }
    const tokens = await response.json()
    accessToken = tokens.access_token
    idToken = tokens.id_token


}