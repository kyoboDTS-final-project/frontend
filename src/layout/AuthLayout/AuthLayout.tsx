import { Outlet } from 'react-router-dom'
import styles from './AuthLayout.module.css'

export function AuthLayout() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>채점냥이</header>
      <Outlet />
    </div>
  )
}
