import { useState } from 'react'
import { AppShell } from './layout/AppShell'
import type { NavId } from './layout/nav'

function App() {
  const [currentNav, setCurrentNav] = useState<NavId>('exams')

  return (
    <AppShell
      orgName="채점냥이"
      userName="김관리"
      userEmail="admin@kyobo.test"
      currentNav={currentNav}
      onNavChange={setCurrentNav}
    />
  )
}

export default App
