import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import MyActivity from '../components/panel/MyActivity'
import { activityTabs } from '../components/panel/activityTabs'
import { roleHome, useAuth } from '../context/AuthContext'
import '../styles/panel.css'

export default function Dashboard() {
  const { user } = useAuth()
  const [tab, setTab] = useState('like')

  // admins and critics have these tabs inside their own panel
  if (user.role !== 'user') return <Navigate to={roleHome(user.role)} replace />

  return (
    <main className="rz-panel">
      <div className="container">
        <div className="rz-panel-head">
          <div>
            <h1><i className="fas fa-user" aria-hidden="true" /> داشبورد من</h1>
            <p className="rz-muted">سلام {user.name}، لایک‌ها، ذخیره‌ها و حساب شما اینجاست.</p>
          </div>
        </div>

        <div className="rz-tabs">
          {activityTabs.map((t) => (
            <button key={t.id} type="button" className={tab === t.id ? 'active' : ''} aria-pressed={tab === t.id} onClick={() => setTab(t.id)}>
              <i className={`fas ${t.icon}`} aria-hidden="true" /> {t.label}
            </button>
          ))}
        </div>

        <MyActivity key={tab} tab={tab} />
      </div>
    </main>
  )
}
