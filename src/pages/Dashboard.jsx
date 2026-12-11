import { useNavigate } from 'react-router-dom'
const FEATURES = [
  { title: 'Mark Attendance', path: '/face-scan' },
  { title: 'Attendance Calendar', path: '/calendar' },
  { title: 'Applied Forms', path: '/forms' },
  { title: 'Profile', path: '/profile' },
]
export default function Dashboard() {
  const nav = useNavigate()
  return <div>{FEATURES.map((f) => <button key={f.path} onClick={() => nav(f.path)}>{f.title}</button>)}</div>
}