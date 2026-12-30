import { authFetch } from './auth'

// 서버가 돌려주는 응답의 모양
type LoginResult = {
    success: boolean // 로그인 성공 여부
    message?: string // 실패했을 때의 안내 문구 (?는 없을 수도 있다는 뜻)
}

export async function login(email: string, password: string): Promise<LoginResult> {
    // 1. CSRF 값 받기 (세션 쿠키도 이때 함께 받는다)
    const csrfResponse = await authFetch('/csrf')
    const csrf = await csrfResponse.json()

    // 2. 이메일과 비밀번호 보내기
    const response = await authFetch('/login', {
        method: 'POST',
        headers: {
            // 1번에서 받은 값을 함께 보낸다
            'X-CSRF-TOKEN': csrf.data.token,
            // form 형식으로 보낸다는 표시. 빼면 JSON으로 보내져서 로그인에 실패
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        // email=...&password=... 모양으로 바꿔 준다
        body: new URLSearchParams({ email, password }),
    })

    // 3. 서버의 응답(JSON)을 돌려준다
    return await response.json()
}