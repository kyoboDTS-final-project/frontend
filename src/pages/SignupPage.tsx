import { useEffect, useState, useRef, type SubmitEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { paths } from '../app/paths'
import { sendCode, verifyCode, signup } from '../api/signup'
import errorIcon from '../assets/icons/error.svg'
import lockIcon from '../assets/icons/lock.svg'
import mailIcon from '../assets/icons/mail.svg'
import styles from './LoginPage.module.css'
import signupStyles from './SignupPage.module.css'

const CODE_SECONDS = 5 * 60
const PASSWORD_RULE = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z\d])[\x21-\x7E]{8,16}$/
function formatTime(seconds: number) {
    const minutes = String(Math.floor(seconds / 60)).padStart(2, '0')
    const rest = String(seconds % 60).padStart(2, '0')
    return `${minutes}:${rest}`
}

export function SignupPage() {
    const navigate = useNavigate()
    const completeDialog = useRef<HTMLDialogElement>(null)
    const [name, setName] = useState('')
    const [submitError, setSubmitError] = useState('')
    const [email, setEmail] = useState('')
    const [code, setCode] = useState('')
    const [emailError, setEmailError] = useState('')
    const [codeError, setCodeError] = useState('')
    const [codeSent, setCodeSent] = useState(false)
    const [verified, setVerified] = useState(false)
    const [secondsLeft, setSecondsLeft] = useState(0)
    const [password, setPassword] = useState('')
    const [passwordConfirm, setPasswordConfirm] = useState('')
    const passwordInvalid = password !== '' && !PASSWORD_RULE.test(password)
    const confirmInvalid = passwordConfirm !== '' && password !== passwordConfirm
    const [busy, setBusy] = useState(false)


    useEffect(() => {
        if (secondsLeft === 0) return
        const timer = setTimeout(() => setSecondsLeft(secondsLeft - 1), 1000)
        return () => clearTimeout(timer)
    }, [secondsLeft])

    function handleEmailChange(value: string) {
        setEmail(value)
        setCode('')
        setEmailError('')
        setCodeError('')
        setCodeSent(false)
        setVerified(false)
        setSecondsLeft(0)
    }

    async function handleSendCode() {
        setEmailError('')
        setBusy(true)
        try {
            const result = await sendCode(email)
            if (result.success) {
                setCode('')
                setCodeError('')
                setCodeSent(true)
                setSecondsLeft(CODE_SECONDS)
            } else {
                setEmailError(result.message ?? '인증코드를 보내지 못했습니다')
            }
        } catch {
            setEmailError('서버에 연결할 수 없습니다')
        } finally {
            setBusy(false)
        }
    }

    async function handleVerifyCode() {
        setCodeError('')
        setBusy(true)
        try {
            const result = await verifyCode(email, code)
            if (result.success) {
                setEmailError('')
                setVerified(true)
                setSecondsLeft(0)
            } else {
                setCodeError(result.message ?? '인증하지 못했습니다')
            }
        } catch {
            setCodeError('서버에 연결할 수 없습니다')
        } finally {
            setBusy(false)
        }
    }
    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault()
        setSubmitError('')

        if (!verified) {
            setEmailError('이메일 인증을 완료해 주세요')
            return
        }
        if (passwordInvalid || confirmInvalid) return

        setBusy(true)
        try {
            const result = await signup(email, password, name)
            if (result.success) {
                completeDialog.current?.showModal()
            } else {
                setSubmitError(result.message ?? '가입하지 못했습니다')
            }
        } catch {
            setSubmitError('서버에 연결할 수 없습니다')
        } finally {
            setBusy(false)
        }
    }
    return (
        <main className={styles.area}>
            <form className={styles.card} onSubmit={handleSubmit}>
                <nav className={styles.tabs}>
                    <Link to={paths.login} className={styles.tab}>
                        로그인
                    </Link>
                    <Link to={paths.signup} className={`${styles.tab} ${styles.tabActive}`}>
                        회원가입
                    </Link>
                </nav>

                <div className={styles.field}>
                    <label htmlFor="name">이름</label>
                    <div className={styles.inputBox}>
                        <input
                            id="name"
                            type="text"
                            autoComplete="name"
                            placeholder="이름을 입력해주세요."
                            maxLength={20}
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            required
                        />
                    </div>
                </div>

                <div className={styles.field}>
                    <div className={styles.labelRow}>
                        <label htmlFor="email">이메일</label>
                        {emailError && (
                            <p className={styles.error} role="alert">
                                <img src={errorIcon} alt="" />
                                {emailError}
                            </p>
                        )}
                    </div>
                    <div className={signupStyles.emailRow}>
                        <div className={`${styles.inputBox} ${signupStyles.emailBox}`}>
                            <img src={mailIcon} alt="" />
                            <input
                                id="email"
                                type="email"
                                autoComplete="username"
                                placeholder="이메일을 입력해주세요."
                                value={email}
                                onChange={(event) => handleEmailChange(event.target.value)}
                                readOnly={busy}
                                required
                            />
                        </div>
                        <button
                            type="button"
                            className={`${signupStyles.codeButton} ${codeSent ? signupStyles.codeButtonSent : ''}`}
                            onClick={handleSendCode}
                            disabled={busy || verified}
                        >
                            {codeSent ? '재전송' : '인증코드 받기'}
                        </button>
                    </div>
                </div>

                <div className={styles.field}>
                    <div className={`${styles.labelRow} ${codeSent ? signupStyles.codeLabelRow : ''}`}>
                        <label htmlFor="code">인증코드</label>
                        {codeError && (
                            <p className={styles.error} role="alert">
                                <img src={errorIcon} alt="" />
                                {codeError}
                            </p>
                        )}
                        {codeSent && !verified && (
                            <span className={signupStyles.timer}>
                                남은 시간 <strong>{formatTime(secondsLeft)}</strong>
                            </span>
                        )}
                    </div>
                    <div className={signupStyles.emailRow}>
                        <div className={`${styles.inputBox} ${codeSent ? signupStyles.emailBox : signupStyles.codeBox}`}>
                            <input
                                id="code"
                                type="text"
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                placeholder="인증코드를 입력해주세요."
                                maxLength={6}
                                value={code}
                                onChange={(event) => setCode(event.target.value)}
                                readOnly={busy || verified}
                                required
                            />
                        </div>

                        {codeSent && (
                            <button
                                type="button"
                                className={`${signupStyles.codeButton} ${signupStyles.codeButtonSent}`}
                                onClick={handleVerifyCode}
                                disabled={busy || verified}
                            >
                                {verified ? '인증 완료' : '인증 확인'}
                            </button>
                        )}
                    </div>
                </div>

                <div className={styles.field}>
                    <div className={styles.labelRow}>
                        <label htmlFor="password">비밀번호</label>
                        {passwordInvalid && (
                            <p className={styles.error} role="alert">
                                <img src={errorIcon} alt="" />
                                영문, 숫자, 특수문자를 조합한 8~16자로 입력해 주세요.
                            </p>
                        )}
                    </div>
                    <div className={styles.inputBox}>
                        <img src={lockIcon} alt="" />
                        <input
                            id="password"
                            type="password"
                            autoComplete="new-password"
                            placeholder="비밀번호를 입력해주세요."
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            required
                        />
                    </div>
                </div>

                <div className={styles.field}>
                    <div className={styles.labelRow}>
                        <label htmlFor="passwordConfirm">비밀번호 확인</label>
                        {confirmInvalid && (
                            <p className={styles.error} role="alert">
                                <img src={errorIcon} alt="" />
                                비밀번호가 일치하지 않습니다.
                            </p>
                        )}
                    </div>
                    <div className={styles.inputBox}>
                        <img src={lockIcon} alt="" />
                        <input
                            id="passwordConfirm"
                            type="password"
                            autoComplete="new-password"
                            placeholder="비밀번호를 확인해주세요."
                            value={passwordConfirm}
                            onChange={(event) => setPasswordConfirm(event.target.value)}
                            required
                        />
                    </div>
                </div>
                {submitError && (
                    <p className={styles.error} role="alert">
                        <img src={errorIcon} alt="" />
                        {submitError}
                    </p>
                )}
                <button type="submit" className={styles.submit} disabled={busy}>
                    가입하기
                </button>
            </form>
            <dialog
                ref={completeDialog}
                className={signupStyles.dialog}
                aria-labelledby="completeTitle"
                onClose={() => navigate(paths.login)}
            >
                <h2 id="completeTitle">회원가입 완료</h2>
                <p>회원가입이 완료되었습니다. 로그인해 주세요.</p>
                <button type="button" className={styles.submit} onClick={() => completeDialog.current?.close()}>
                    확인
                </button>
            </dialog>
        </main>
    )
}
