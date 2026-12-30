import { Link } from 'react-router-dom'
import { paths } from '../app/paths'
import lockIcon from '../assets/icons/lock.svg'
import mailIcon from '../assets/icons/mail.svg'
import styles from './LoginPage.module.css'

export function LoginPage() {
  return (
    <main className={styles.area}>
      <form className={styles.card}>
        <nav className={styles.tabs}>
          <Link to={paths.login} className={`${styles.tab} ${styles.tabActive}`}>
            로그인
          </Link>
          <Link to={paths.signup} className={styles.tab}>
            회원가입
          </Link>
        </nav>

        <div className={styles.field}>
          <label htmlFor="email">이메일</label>
          <div className={styles.inputBox}>
            <img src={mailIcon} alt="" />
            <input
              id="email"
              type="email"
              autoComplete="username"
              placeholder="이메일을 입력해주세요."
            />
          </div>
        </div>

        {/* 3. 비밀번호 */}
        <div className={styles.field}>
          <div className={styles.labelRow}>
            <label htmlFor="password">비밀번호</label>
            <Link to={paths.findAccount} className={styles.findLink}>
              비밀번호 찾기
            </Link>
          </div>
          <div className={styles.inputBox}>
            <img src={lockIcon} alt="" />
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="비밀번호를 입력해주세요."
            />
          </div>
        </div>

        <button type="button" className={styles.submit}>
          로그인
        </button>

        <p className={styles.guide}>
          아직 회원이 아니신가요?
          <Link to={paths.signup} className={styles.signupLink}>
            회원가입하기
          </Link>
        </p>
      </form>
    </main>
  )
}