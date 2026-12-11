import { useState } from 'react'
import api from '../services/api.js'
export default function Profile() {
  const [old_password, setOld] = useState('')
  const [new_password, setNew] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    const s = JSON.parse(localStorage.getItem('student') || '{}')
    await api.post('/auth/change-password', { roll_no: s.roll_no, old_password, new_password })
    alert('Password Changed')
  }
  return <form onSubmit={submit}>
    <input type="password" placeholder="Old Password" onChange={(e) => setOld(e.target.value)} required />
    <input type="password" placeholder="New Password" onChange={(e) => setNew(e.target.value)} required />
    <button>Change Password</button>
  </form>
}