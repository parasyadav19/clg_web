import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api.js'

export default function Auth({ mode }) {
  const [f, setF] = useState({})
  const nav = useNavigate()
  const change = (e) => setF({ ...f, [e.target.name]: e.target.value })
  const submit = async (e) => {
    e.preventDefault()
    const url = mode === 'register' ? '/auth/register' : '/auth/login'
    const res = await api.post(url, f)
    if (mode === 'login') {
      localStorage.setItem('token', res.data.access_token)
      localStorage.setItem('student', JSON.stringify(res.data.student))
      nav(res.data.student.is_first_login ? '/profile' : '/dashboard')
    } else nav('/login')
  }
  return (
    <form onSubmit={submit}>
      <h2>{mode === 'register' ? 'Register' : 'Login'}</h2>
      <input name="roll_no" placeholder="Roll No" onChange={change} required />
      {mode === 'register' && <>
        <input name="name" placeholder="Name" onChange={change} required />
        <input name="branch" placeholder="Branch" onChange={change} required />
        <input name="year" placeholder="Year" onChange={change} required />
      </>}
      <input name="password" type="password" placeholder="Password" onChange={change} />
      <button>{mode === 'register' ? 'Register' : 'Login'}</button>
    </form>
  )
}
