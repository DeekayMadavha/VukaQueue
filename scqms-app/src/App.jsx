import { useState } from 'react'
import { useAuth } from './contexts/AuthContext'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import QueuePage from './pages/QueuePage'
import AdminPage from './pages/AdminPage'

export default function App() {
  const { user } = useAuth()
  const [page, setPage] = useState('dashboard')
  const [selectedQueue, setSelectedQueue] = useState(null)

  if (!user) return <LoginPage />

  if (page === 'queue' && selectedQueue) {
    return <QueuePage queue={selectedQueue} onBack={() => setPage('dashboard')} />
  }

  if (page === 'admin') {
    return <AdminPage onBack={() => setPage('dashboard')} />
  }

  return (
      <DashboardPage
          onSelectQueue={queue => { setSelectedQueue(queue); setPage('queue') }}
          onAdmin={() => setPage('admin')}
      />
  )
}