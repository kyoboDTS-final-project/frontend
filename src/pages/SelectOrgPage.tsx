import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { listOrganizations, type Organization } from '../api/organizations'
import { paths } from '../app/paths'
import { adminFromAccessToken } from '../session/adminFromToken'
import { useSession } from '../session/useSession'
import type { AdminProfile } from '../session/session-types'
import styles from './SelectOrgPage.module.css'
import { welcomeMessage } from './selectOrg'

export function SelectOrgRoute() {
  const { admin, setAdmin } = useSession()
  const resolved = admin ?? adminFromAccessToken()

  useEffect(() => {
    if (admin) return
    const fromToken = adminFromAccessToken()
    if (fromToken) setAdmin(fromToken)
  }, [admin, setAdmin])

  return <SelectOrgPage admin={resolved} />
}

export function SelectOrgPage({ admin }: { admin: AdminProfile | null }) {
  const { setOrganization } = useSession();
  const navigate = useNavigate();
  const [items, setItems] = useState<Organization[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const list = await listOrganizations();
        if (!cancelled) setItems(list);
      } catch {
        if (!cancelled) setError('조직 목록을 불러오지 못했습니다.');
      }
    }
    void load()
    return () => {
      cancelled = true;
    }
  }, [])

  function enter(org: Organization) {
    setOrganization({ id: org.organizationId, name: org.name, superAdminId: org.superAdminId });
    navigate(paths.exams);
  }

  // TODO: 이름 가져오는 방식 확인 필요 
  return (
    <main className={styles.area}>
      <section className={styles.card}>
        <h1 className={styles.title}>{welcomeMessage(admin?.name)}</h1>
        {error ? (
          <p className={styles.status} role="alert">
            {error}
          </p>
        ) : items === null ? (
          <p className={styles.status}>불러오는 중입니다.</p>
        ) : items.length === 0 ? (
          <p className={styles.status}>속한 조직이 없습니다.</p>
        ) : (
          <ul className={styles.list}>
            {items.map((org) => (
              <li key={org.organizationId}>
                <button type="button" className={styles.row} onClick={() => enter(org)}>
                  <div className={styles.org}>
                    <span className={styles.orgName}>{org.name}</span>
                    {admin?.id === org.superAdminId
                      ? <span className={styles.role}>관리자</span>
                      : <span className={styles.role}>조직원</span>
                    }
                  </div>
                  <span className={styles.enter}>입장</span>
                </button>
              </li>
            ))}
          </ul>
        )}
        <button type="button" className={styles.create}>
          + 새 조직 생성하기
        </button>
      </section>
    </main>
  )
}
