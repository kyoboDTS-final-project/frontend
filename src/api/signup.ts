import{authFetch} from './auth'

type SignupResult = {
    success: boolean
    message?: string
}

export async function sendCode(email: string): Promise<SignupResult> {;
    const resposne = await authFetch('/email-verifications/send',{
        method: 'POST',
        body: JSON.stringify({email}),
    })
    return resposne.json()
}
export async function verifyCode(email: string, code: string): Promise<SignupResult> {
    const resposne = await authFetch('/email-verifications/verify',{
        method:'POST',
        body: JSON.stringify({email,code}),
    })
    return resposne.json()
    
}