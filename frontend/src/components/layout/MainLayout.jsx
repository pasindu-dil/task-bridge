import { useCallback, useState } from 'react'
import { Outlet, ScrollRestoration } from 'react-router'
import Footer from '@/components/layout/Footer'
import Header from '@/components/layout/Header'
import Toast from '@/components/ui/Toast'

/**
 * Public site chrome (home, find a service, organization profiles, booking).
 * Pages get { notify(message) } via useOutletContext().
 */
export default function MainLayout() {
  const [notice, setNotice] = useState('')
  const notify = useCallback((message) => setNotice(message), [])
  const dismissNotice = useCallback(() => setNotice(''), [])

  return (
    <div className="min-h-screen bg-surface">
      <Header />
      <main>
        <Outlet context={{ notify }} />
      </main>
      <Footer />
      {notice && <Toast message={notice} onDismiss={dismissNotice} />}
      <ScrollRestoration />
    </div>
  )
}
