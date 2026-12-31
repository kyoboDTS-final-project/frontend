import { Link } from 'react-router-dom'
import { paths } from '../app/paths'
import { useState, type SubmitEvent } from 'react'
import { login } from '../api/login'
import { startAuthorize } from '../api/authorize'
import lockIcon from '../assets/icons/lock.svg'
import mailIcon from '../assets/icons/mail.svg'
import errorIcon from '../assets/icons/error.svg'
import styles from './LoginPage.module.css'

export function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  
  async function handleSubmit(event:SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    
    try{
      const result = await login(email,password)
      if(result.success){
        await startAuthorize()
      }else{
        setError(result.message ?? '로그인하지 못했습니다.')
      }
    }catch{
      setError('서버에 연결할 수 없습니다')
    }finally{
      setSubmitting(false)
    }
  }

  return (
    <main className={styles.area}>
      <form className={styles.card} onSubmit={handleSubmit}>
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
              value={email}
              onChange={(event)=>setEmail(event.target.value)}
              required
            />
          </div>
        </div>

        {/* 3. 비밀번호 */}
        <div className={styles.field}>
          <div className={styles.labelRow}>
            <label htmlFor="password">비밀번호</label>
            {error &&(
            <p className ={styles.error} role="alert">
              <img src={errorIcon} alt=""/>
              {error}</p>)}
              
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
              value={password}
              onChange={(event)=>setPassword(event.target.value)}
              required
            />
          </div>
        </div>

        <button type="submit" className={styles.submit} disabled={submitting}>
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