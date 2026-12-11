import { useEffect, useState } from 'react'
import api from '../services/api.js'
export default function Forms() {
  const [list, setList] = useState([])
  useEffect(() => {
    const s = JSON.parse(localStorage.getItem('student') || '{}')
    api.get(`/forms?roll_no=${s.roll_no}`).then(r => setList(r.data))
  }, [])
  return <div>{list.map((f) => <p key={f.id}>{f.form_type} - {f.status}</p>)}</div>
}