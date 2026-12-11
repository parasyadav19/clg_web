import { useRef, useState } from 'react'
import api from '../../services/api.js'
export default function FaceScan() {
  const videoRef = useRef(null)
  const [msg, setMsg] = useState('')
  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true })
    videoRef.current.srcObject = stream
  }
  const scan = async () => {
    const s = JSON.parse(localStorage.getItem('student') || '{}')
    const res = await api.post('/attendance/face-scan', { roll_no: s.roll_no })
    setMsg(res.data.msg)
  }
  return <div>
    <video ref={videoRef} autoPlay width="400" />
    <button onClick={startCamera}>Camera On</button>
    <button onClick={scan}>Scan & Mark</button>
    <p>{msg}</p>
  </div>
}