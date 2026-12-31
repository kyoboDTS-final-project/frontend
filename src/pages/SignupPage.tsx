import { Link } from 'react-router-dom'
import { paths } from '../app/paths'
import lockIcon from '../assets/icons/lock.svg'
import mailIcon from '../assets/icons/mail.svg'
import styles from './LoginPage.module.css'
import signupStyles from './SignupPage.module.css'

export function SignupPage() {
    return (
        <main className={styles.area}>
            <form className={styles.card}>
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
                            required
                        />
                    </div>
                </div>

                <div className={styles.field}>
                    <label htmlFor="email">이메일</label>
                    <div className={signupStyles.emailRow}>
                        <div className={`${styles.inputBox} ${signupStyles.emailBox}`}>
                            <img src={mailIcon} alt="" />
                            <input
                                id="email"
                                type="email"
                                autoComplete="username"
                                placeholder="이메일을 입력해주세요."
                                required
                            />
                        </div>
                        <button type="button" className={signupStyles.codeButton}>
                            인증코드 받기
                        </button>
                    </div>
                </div>

                <div className={styles.field}>
                    <label htmlFor="code">인증코드</label>
                    <div className={styles.inputBox}>
                        <input
                            id="code"
                            type="text"
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            placeholder="인증코드를 입력해주세요."
                            maxLength={6}
                            required
                        />
                    </div>
                </div>

                <div className={styles.field}>
                    <label htmlFor="password">비밀번호</label>
                    <div className={styles.inputBox}>
                        <img src={lockIcon} alt="" />
                        <input
                            id="password"
                            type="password"
                            autoComplete="new-password"
                            placeholder="비밀번호를 입력해주세요."
                            required
                        />
                    </div>
                </div>

                <div className={styles.field}>
                    <label htmlFor="passwordConfirm">비밀번호 확인</label>
                    <div className={styles.inputBox}>
                        <img src={lockIcon} alt="" />
                        <input
                            id="passwordConfirm"
                            type="password"
                            autoComplete="new-password"
                            placeholder="비밀번호를 확인해주세요."
                            required
                        />
                    </div>
                </div>

                <button type="submit" className={styles.submit}>
                    가입하기
                </button>
            </form>
        </main>
    )
}