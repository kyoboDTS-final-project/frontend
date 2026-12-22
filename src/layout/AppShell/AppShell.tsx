import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useState, type ReactNode } from 'react'
import { paths } from '../../app/paths'
import { useSession } from '../../session/useSession'
import { HeaderActionsSlotContext } from './HeaderActionsSlotContext'
import { NAV_ITEMS } from './nav'
import { NavIcon } from './NavIcons'
import styles from './AppShell.module.css'

export function AppShell({ children }: { children: ReactNode }) {
  const { admin, organization, setOrganization } = useSession()
  const navigate = useNavigate()
  const location = useLocation()
  const [actionsSlot, setActionsSlot] = useState<HTMLDivElement | null>(null)
  const currentItem = NAV_ITEMS.find((item) => item.path === location.pathname)
  const orgInitial = organization?.name.slice(0, 1) ?? ''

  return (
    <HeaderActionsSlotContext value={actionsSlot}>
      <div className={styles.shell}>
        <aside className={styles.sidebar}>
          <div className={styles.org}>
            <div className={styles.avatar} aria-hidden="true">
              {orgInitial}
            </div>
            <div className={styles.orgMeta}>
              <span className={styles.orgName}>{organization?.name}</span>
              <button
                type="button"
                className={styles.orgSwitch}
                onClick={() => {
                  setOrganization(null)
                  navigate(paths.selectOrg)
                }}
              >
                조직 변경하기
              </button>
            </div>
          </div>
          <nav className={styles.nav} aria-label="주 메뉴">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.id}
                to={item.path}
                className={({ isActive }) =>
                  `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
                }
              >
                <NavIcon id={item.id} className={styles.icon} />
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className={styles.userSlot}>
            <div className={styles.userCard}>
              {admin ? (
                <>
                  <div className={styles.userName}>{admin.name}</div>
                  <div className={styles.userEmail}>{admin.email}</div>
                </>
              ) : (
                <div className={styles.userFallback}>재로그인 필요</div>
              )}
            </div>
          </div>
        </aside>
        <div className={styles.main}>
          <header className={styles.topbar}>
            <h1 className={styles.title}>{currentItem?.label}</h1>
            <div ref={setActionsSlot} className={styles.actions} />
          </header>
          <main className={styles.content}>{children}</main>
        </div>
      </div>
    </HeaderActionsSlotContext>
  )
}
