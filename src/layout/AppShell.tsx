import { NAV_ITEMS, type NavId } from './nav'
import { NavIcon } from './NavIcons'
import styles from './AppShell.module.css'

type AppShellProps = {
  orgName: string
  userName: string
  userEmail: string
  currentNav: NavId
  onNavChange: (id: NavId) => void
}

export function AppShell({
  orgName,
  userName,
  userEmail,
  currentNav,
  onNavChange,
}: AppShellProps) {
  const currentLabel = NAV_ITEMS.find((item) => item.id === currentNav)?.label ?? ''
  const orgInitial = orgName.slice(0, 1)

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <div className={styles.org}>
          <div className={styles.avatar} aria-hidden="true">
            {orgInitial}
          </div>
          <div className={styles.orgMeta}>
            <span className={styles.orgName}>{orgName}</span>
            <button type="button" className={styles.orgSwitch}>
              조직 변경하기
            </button>
          </div>
        </div>
        <nav className={styles.nav} aria-label="주 메뉴">
          {NAV_ITEMS.map((item) => {
            const active = item.id === currentNav
            return (
              <button
                key={item.id}
                type="button"
                className={`${styles.navItem} ${active ? styles.navItemActive : ''}`}
                aria-current={active ? 'page' : undefined}
                onClick={() => onNavChange(item.id)}
              >
                <NavIcon id={item.id} className={styles.icon} />
                {item.label}
              </button>
            )
          })}
        </nav>
        <div className={styles.userCard}>
          <div className={styles.userName}>{userName}</div>
          <div className={styles.userEmail}>{userEmail}</div>
        </div>
      </aside>
      <div className={styles.main}>
        <header className={styles.topbar}>
          <h1 className={styles.title}>{currentLabel}</h1>
          {currentNav === 'exams' ? (
            <button type="button" className={styles.createButton}>
              시험 생성
            </button>
          ) : null}
        </header>
        <main className={styles.content} />
      </div>
    </div>
  )
}
