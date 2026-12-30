import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { exchangeCode, getTokenAdmin } from '../api/token'
import { paths } from '../app/paths'
import { useSession } from '../session/useSession'

export function CallbackPage() {
    const navigate = useNavigate()
    const { setAdmin } = useSession()
    const [failed, setFailed] = useState(false)
    const started = useRef(false)

    useEffect(() => {
        if (started.current) return
        started.current = true

        async function run() {
            try {
                await exchangeCode()
                const admin = getTokenAdmin()
                if (!admin) throw new Error('관리자 정보가 없습니다.')
                setAdmin(admin)
                navigate(paths.selectOrg, { replace: true })
            } catch {
                setFailed(true)
            }
        }
        void run()

    }, [navigate, setAdmin])
    if (failed) {
        return (
            <p>
                로그인하지 못했습니다.<Link to={paths.login}>다시 로그인하기</Link>
            </p>
        )
    }

    return <p>로그인 처리 중입니다...</p>
}