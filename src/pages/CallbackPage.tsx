import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { exchangeCode } from '../api/token'
import { paths } from '../app/paths'

export function CallbackPage() {
    const navigate = useNavigate()
    const [failed, setFailed] = useState(false)
    const started = useRef(false)

    useEffect(() => {
        if (started.current) return
        started.current = true

        async function run() {
            try {
                await exchangeCode()
                navigate(paths.selectOrg, { replace: true })
            } catch {
                setFailed(true)
            }
        }
        void run()

    }, [navigate])
    if (failed) {
        return (
            <p>
                로그인하지 못했습니다.<Link to={paths.login}>다시 로그인하기</Link>
            </p>
        )
    }

    return <p>로그인 처리 중입니다...</p>
}
