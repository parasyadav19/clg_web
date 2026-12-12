import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api.js'
import { loadFaceModel, getFaceDescriptor } from '../utils/face.js'

export default function Auth({ mode }) {
  const [f, setF] = useState({})
  const [faceImage, setFaceImage] = useState("")
  const [faceDescriptor, setFaceDescriptor] = useState(null)
  const [cameraOn, setCameraOn] = useState(false)
  const [msg, setMsg] = useState("")
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const nav = useNavigate()

  useEffect(() => { loadFaceModel().catch(()=>{}); }, [])

  const change = (e) => setF({ ...f, [e.target.name]: e.target.value })

  async function startCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      setCameraOn(true);
      setTimeout(() => { if (videoRef.current) videoRef.current.srcObject = stream; }, 100);
    } catch { alert("Camera permission de bhai!"); }
  }
  function stopCamera() {
    if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
    setCameraOn(false);
  }
  async function captureFace() {
    try {
      const desc = await getFaceDescriptor(videoRef.current);
      setFaceDescriptor(desc);
    } catch (e) { alert(e.message); return; }
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    canvas.getContext("2d").drawImage(videoRef.current, 0, 0);
    setFaceImage(canvas.toDataURL("image/jpeg", 0.8));
    stopCamera();
  }

  const submit = async (e) => {
    e.preventDefault()
    if (!f.roll_no?.trim()) { setMsg("Roll No daal bhai!"); return; }
    if (!f.password?.trim()) { setMsg("Password dena zaroori hai!"); return; }
    if (mode === 'register') {
      if (!f.name?.trim()) { setMsg("Name daal!"); return; }
      if (!faceImage) { setMsg("Pehle Face Capture kar bhai! 📷"); return; }
    }
    try {
      const url = mode === 'register' ? '/auth/register' : '/auth/login'
      // NEW - register me face_image + face_descriptor bhej rahe hai
      const body = mode === 'register'
        ? { ...f, face_image: faceImage, face_descriptor: faceDescriptor }
        : f;
      const res = await api.post(url, body)
      if (mode === 'login') {
        localStorage.setItem('token', res.data.access_token)
        localStorage.setItem('student', JSON.stringify(res.data.student))
        nav(res.data.student.is_first_login ? '/profile' : '/dashboard')
      } else nav('/login')
    } catch (err) {
      setMsg(err.response?.data?.detail || "Error aa gaya");
    }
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
      <input name="password" type="password" placeholder="Password (min 6)" onChange={change} required />

      {mode === 'register' && (
        <div style={{marginTop:12,border:"1px dashed #c7d2fe",borderRadius:12,padding:12,background:"#eef2ff"}}>
          <label>📷 Face Capture - Compulsory</label>
          {!cameraOn && !faceImage && <button type="button" onClick={startCamera} style={{width:"100%",padding:10,marginTop:8,border:"none",borderRadius:10,background:"#4f46e5",color:"white",fontWeight:700,cursor:"pointer"}}>📷 Open Camera</button>}
          {cameraOn && (
            <div>
              <video ref={videoRef} autoPlay playsInline style={{width:"100%",borderRadius:10,marginTop:8,background:"black"}} />
              <div style={{display:"flex",gap:8,marginTop:8}}>
                <button type="button" onClick={captureFace} style={{flex:1,padding:10,border:"none",borderRadius:10,background:"#22c55e",color:"white",fontWeight:700,cursor:"pointer"}}>✅ Capture</button>
                <button type="button" onClick={stopCamera} style={{flex:1,padding:10,border:"none",borderRadius:10,background:"#ef4444",color:"white",fontWeight:700,cursor:"pointer"}}>Close</button>
              </div>
            </div>
          )}
          {faceImage && (
            <div style={{textAlign:"center"}}>
              <img src={faceImage} alt="captured" style={{width:120,height:120,objectFit:"cover",borderRadius:12,marginTop:8,border:"3px solid #22c55e"}} />
              <p style={{fontSize:12,color:"#16a34a",fontWeight:700}}>✅ Face Captured!</p>
              <button type="button" onClick={()=>{setFaceImage(""); setFaceDescriptor(null);}}>🔄 Retake</button>
            </div>
          )}
        </div>
      )}

      <button>{mode === 'register' ? 'Register' : 'Login'}</button>
      {msg && <p style={{color:"red",fontSize:13}}>{msg}</p>}
    </form>
  )
}