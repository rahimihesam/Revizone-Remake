import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

function Message({ result }) {
  if (!result) return null
  return (
    <div className={`rz-alert${result.ok ? ' info' : ''}`} role={result.ok ? 'status' : 'alert'}>
      {result.text}
    </div>
  )
}

function ProfileForm() {
  const { user, updateProfile } = useAuth()
  const [name, setName] = useState(user.name)
  const [email, setEmail] = useState(user.email)
  const [password, setPassword] = useState('')
  const [result, setResult] = useState(null)
  const emailChanged = email.trim().toLowerCase() !== user.email.toLowerCase()

  function onSubmit(e) {
    e.preventDefault()
    const res = updateProfile({ name, email, currentPassword: password })
    setResult({ ok: res.ok, text: res.ok ? 'مشخصات ذخیره شد.' : res.error })
    if (res.ok) {
      setName(name.trim())
      setEmail(email.trim())
      setPassword('')
    }
  }

  return (
    <form className="rz-box" onSubmit={onSubmit} noValidate>
      <h2>مشخصات حساب</h2>
      <Message result={result} />
      <label className="rz-field">
        <span>نام نمایشی</span>
        <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
      </label>
      <label className="rz-field">
        <span>ایمیل</span>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" dir="ltr" />
      </label>
      {emailChanged && (
        <label className="rz-field">
          <span>رمز عبور فعلی (برای تغییر ایمیل)</span>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" dir="ltr" />
        </label>
      )}
      <div className="rz-actions">
        <button type="submit" className="rz-btn primary">ذخیره تغییرات</button>
      </div>
    </form>
  )
}

function PasswordForm() {
  const { changePassword } = useAuth()
  const [result, setResult] = useState(null)

  function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const f = Object.fromEntries(new FormData(form))
    if (f.next !== f.confirm) return setResult({ ok: false, text: 'رمز جدید و تکرار آن یکسان نیستند.' })
    const res = changePassword(f.current, f.next)
    setResult({ ok: res.ok, text: res.ok ? 'رمز عبور تغییر کرد.' : res.error })
    if (res.ok) form.reset()
  }

  return (
    <form className="rz-box" onSubmit={onSubmit} noValidate>
      <h2>تغییر رمز عبور</h2>
      <Message result={result} />
      <label className="rz-field">
        <span>رمز عبور فعلی</span>
        <input name="current" type="password" autoComplete="current-password" dir="ltr" />
      </label>
      <label className="rz-field">
        <span>رمز عبور جدید</span>
        <input name="next" type="password" autoComplete="new-password" dir="ltr" />
      </label>
      <label className="rz-field">
        <span>تکرار رمز جدید</span>
        <input name="confirm" type="password" autoComplete="new-password" dir="ltr" />
      </label>
      <div className="rz-actions">
        <button type="submit" className="rz-btn primary">تغییر رمز</button>
      </div>
    </form>
  )
}

export default function AccountForm() {
  return (
    <>
      <ProfileForm />
      <PasswordForm />
    </>
  )
}
