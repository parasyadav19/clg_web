import { useEffect, useState } from 'react'
import api from '../services/api.js'
export default function Calendar() {
  const [list, setList] = useState([])
  useEffect(() => {
    const s = JSON.parse(localStorage.getItem('student') || '{}')
    api.get(`/attendance?roll_no=${s.roll_no}`).then(r => setList(r.data))
  }, [])
  return <div>{list.map((a) => <p key={a.id}>{a.date} - {a.status}</p>)}</div>
}