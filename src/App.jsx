import { useState, useRef, useEffect } from "react";
import Landing from "./components/Landing.jsx";
import { PrimaryButton, SecondaryButton, NavButton, ActionCard } from "./components/Buttons.jsx";
import { loadFaceModel, getFaceDescriptor, getGPS } from "./utils/face.js";

const API = import.meta.env.VITE_BACKEND_URL || " https://clweb2-eight.vercel.app";
const FONT = "'Plus Jakarta Sans',sans-serif";

export default function App() {
  const [page, setPage] = useState("home");
  const [mode, setMode] = useState("reg");
  const [roll_no, setRoll] = useState("");
  const [name, setName] = useState("");
  const [branch, setBranch] = useState("CSE");
  const [year, setYear] = useState("2nd");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [user, setUser] = useState(null);
  const [forms, setForms] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [formType, setFormType] = useState("Scholarship Form");
  const [loading, setLoading] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [showFace, setShowFace] = useState(false);
  const [faceImage, setFaceImage] = useState("");
  const [faceDescriptor, setFaceDescriptor] = useState(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [scanMsg, setScanMsg] = useState("");
  const [distance, setDistance] = useState(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const scanVideoRef = useRef(null);
  const scanStreamRef = useRef(null);

  useEffect(() => { loadFaceModel().catch(()=>{}); }, []);

  async function startCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      setCameraOn(true);
      setTimeout(() => { if (videoRef.current) videoRef.current.srcObject = stream; }, 100);
    } catch { alert("Please allow camera permission to continue."); }
  }
  function stopCamera() {
    if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
    setCameraOn(false);
  }
  async function captureFace() {
    const video = videoRef.current;
    if (!video) return;
    try {
      const desc = await getFaceDescriptor(video);
      setFaceDescriptor(desc);
    } catch (e) { alert(e.message); return; }
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth; canvas.height = video.videoHeight;
    canvas.getContext("2d").drawImage(video, 0, 0);
    const img = canvas.toDataURL("image/jpeg", 0.8);
    setFaceImage(img);
    stopCamera();
  }
  async function startScanCamera() {
    setScanMsg("Opening camera...");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      scanStreamRef.current = stream;
      setTimeout(() => { if (scanVideoRef.current) scanVideoRef.current.srcObject = stream; }, 100);
      setScanMsg("Keep your face straight, then tap Mark Attendance.");
    } catch { setScanMsg("Please allow camera permission to continue."); }
  }
  function stopScanCamera() {
    if (scanStreamRef.current) scanStreamRef.current.getTracks().forEach(t => t.stop());
    scanStreamRef.current = null;
  }
  async function checkDistanceOnly() {
    try {
      const gps = await getGPS();
      const r = await fetch(API + "/attendance/check-distance", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(gps) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.detail || "Error");
      setDistance(d.distance_meters);
      setScanMsg(d.inside ? `You are inside campus - ${d.distance_meters}m` : `You are outside campus - ${d.distance_meters}m away`);
    } catch (e) { setScanMsg(e.message); }
  }
  async function markAttendance() {
    setScanMsg("Verifying GPS and face, please wait...");
    setLoading(true);
    try {
      const gps = await getGPS();
      const desc = await getFaceDescriptor(scanVideoRef.current);
      const r = await fetch(API + "/attendance/face-scan", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ roll_no: roll_no.trim(), face_descriptor: desc, latitude: gps.latitude, longitude: gps.longitude }) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.detail || "Attendance could not be marked");
      setScanMsg(`Attendance marked successfully - ${d.distance_meters}m - ${d.time}`);
      stopScanCamera();
      loadAttendance(roll_no);
    } catch (e) { setScanMsg(e.message); }
    setLoading(false);
  }

  const initials = (user?.name || name || "Paras Yadav").split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase();

  function goLogin() { setMode("login"); setMsg(""); setPage("login"); window.scrollTo(0,0); }
  function goRegister() { setMode("reg"); setMsg(""); setPage("login"); window.scrollTo(0,0); }

  async function doAuth() {
    if (!roll_no.trim()) { setMsg("Please enter your Roll No."); return; }
    if (mode === "reg" && !name.trim()) { setMsg("Please enter your name."); return; }
    if (mode === "reg" && !faceImage) { setMsg("Please capture your face to continue."); return; }
    if (!password.trim()) { setMsg("Password is required."); return; }
    if (password.length < 6) { setMsg("Password must be at least 6 characters."); return; }
    const pass = password;
    setLoading(true); setMsg("Please wait...");
    try {
      const url = mode === "reg" ? "/auth/register" : "/auth/login";
      const body = mode === "reg" ? { roll_no: roll_no.trim(), name, branch, year, password: pass, face_image: faceImage, face_descriptor: faceDescriptor } : { roll_no: roll_no.trim(), password: pass };
      const r = await fetch(API + url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const d = await r.json();
      if (!r.ok) { setMsg(d.detail || "Error"); setLoading(false); return; }
      if (mode === "reg") { setMsg("Registered successfully. Please login."); setMode("login"); setFaceImage(""); setFaceDescriptor(null); setPassword(""); }
      else { setUser(d.student); setMsg(""); setPage("dash"); loadForms(roll_no); loadAttendance(roll_no); }
    } catch { setMsg("Backend is not responding. Please check server configuration."); }
    setLoading(false);
  }
  async function loadForms(rno = roll_no) { try { const r = await fetch(`${API}/forms?roll_no=${rno}`); const data = await r.json(); if (Array.isArray(data)) setForms(data); } catch {} }
  async function loadAttendance(rno = roll_no) { try { const r = await fetch(`${API}/attendance?roll_no=${rno}`); const data = await r.json(); if (Array.isArray(data)) setAttendance(data); } catch {} }
  async function applyForm() { const r = await fetch(API + "/forms", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ roll_no, form_type: formType }) }); if (r.ok) loadForms(); }
  async function changePassword() {
    if (!oldPass || !newPass) { alert("Please enter both passwords."); return; }
    if (newPass.length < 6) { alert("New password must be at least 6 characters."); return; }
    const r = await fetch(API + "/auth/change-password", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ roll_no, old_password: oldPass, new_password: newPass }) });
    const d = await r.json();
    if (r.ok) { setShowPass(false); setOldPass(""); setNewPass(""); alert("Password updated successfully."); } else alert(d.detail || "Error");
  }
  function downloadReport() {
    if (attendance.length === 0) { alert("No attendance records found."); return; }
    const csv = "id,date,status\n" + attendance.map(a => `${a.id},${a.date},${a.status}`).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `${roll_no}_attendance.csv`; a.click();
  }

  const Modal = ({ onClose, children }) => (
    <div style={{position:"fixed",inset:0,background:"rgba(10,37,64,0.55)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:99,padding:16,fontFamily:FONT}} onClick={onClose}>
      <div style={{background:"white",borderRadius:12,overflow:"hidden",width:400,maxWidth:"100%",border:"1px solid #e2e8f0"}} onClick={e=>e.stopPropagation()}>{children}</div>
    </div>
  );
  const ProfileModal = () => (
    <Modal onClose={()=>setShowProfile(false)}>
      <div style={{background:"#0a2540",padding:28,textAlign:"center",color:"white"}}>
        <div style={{width:88,height:88,borderRadius:"50%",background:"white",color:"#0a2540",fontSize:28,fontWeight:800,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto"}}>{initials}</div>
        <h2 style={{marginTop:12,fontSize:20}}>{user?.name || name || "Paras Yadav"}</h2><p style={{fontSize:13,opacity:0.8}}>Student • {year} Year • {branch}</p>
      </div>
      <div style={{padding:20,fontFamily:FONT}}>
        <div style={{display:"flex",justifyContent:"space-between",fontSize:13,padding:"10px 0",borderBottom:"1px solid #f1f5f9"}}><span style={{color:"#64748b"}}>Roll No</span><b>{roll_no}</b></div>
        <div style={{display:"flex",justifyContent:"space-between",fontSize:13,padding:"10px 0",borderBottom:"1px solid #f1f5f9"}}><span style={{color:"#64748b"}}>Branch</span><b>{branch}</b></div>
        <div style={{display:"flex",justifyContent:"space-between",fontSize:13,padding:"10px 0"}}><span style={{color:"#64748b"}}>Year</span><b>{year}</b></div>
        <button onClick={()=>setShowProfile(false)} style={{width:"100%",padding:11,marginTop:10,border:"none",borderRadius:8,background:"#dc2626",color:"white",fontWeight:700,cursor:"pointer",fontFamily:FONT}}>Close</button>
      </div>
    </Modal>
  );

  if (page === "home") return <Landing onLogin={goLogin} onRegister={goRegister} />;

  if (page === "login") return (
    <div className="page" style={{fontFamily:FONT}}><div className="login-wrap">
      <button onClick={()=>setPage("home")} style={{position:"absolute",top:16,left:16,padding:"8px 14px",border:"none",background:"white",borderRadius:8,cursor:"pointer",fontWeight:700,fontFamily:FONT}}>Back to Home</button>
      <div className="login-card">
        <div className="login-left" style={{background:"#0a2540"}}><h2>Face Recognition<br/>Attendance</h2><p>Secure, fast and contactless attendance for students using face recognition.</p><div style={{marginTop:20,fontSize:13,opacity:0.8}}>SURABHI Group of Institutions</div></div>
        <div className="login-right">
          <div className="tabs"><button type="button" className={mode==="reg"?"active":""} onClick={()=>{setMode("reg"); setMsg("");}}>Register</button><button type="button" className={mode==="login"?"active":""} onClick={()=>{setMode("login"); setMsg("");}}>Login</button></div>
          <h3 style={{color:"#0a2540"}}>{mode==="reg"?"Create Your Student Account":"Welcome Back"}</h3>
          <label>Roll No</label><input value={roll_no} onChange={e=>setRoll(e.target.value)} placeholder="e.g. 21CS10045" />
          {mode==="reg" && (<><label>Name</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Alex Johnson" /><label>Branch</label><select value={branch} onChange={e=>setBranch(e.target.value)}><option>CSE</option><option>ECE</option><option>ME</option><option>CE</option></select><label>Year</label><select value={year} onChange={e=>setYear(e.target.value)}><option>1st</option><option>2nd</option><option>3rd</option><option>4th</option></select></>)}
          <label>Password</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Min 6 characters" />
          {mode==="reg" && (
            <div style={{marginTop:12,border:"1px solid #e2e8f0",borderRadius:12,padding:12,background:"#f8fafc"}}>
              <label style={{margin:0,color:"#0a2540"}}>Face Capture - Required</label>
              {!cameraOn && !faceImage && <button type="button" onClick={startCamera} style={{width:"100%",padding:10,marginTop:8,border:"none",borderRadius:8,background:"#dc2626",color:"white",fontWeight:700,cursor:"pointer",fontFamily:FONT}}>Open Camera</button>}
              {cameraOn && (
                <div>
                  <video ref={videoRef} autoPlay playsInline style={{width:"100%",borderRadius:10,marginTop:8,background:"black"}} />
                  <div style={{display:"flex",gap:8,marginTop:8}}>
                    <button type="button" onClick={captureFace} style={{flex:1,padding:10,border:"none",borderRadius:8,background:"#0a2540",color:"white",fontWeight:700,cursor:"pointer",fontFamily:FONT}}>Capture Face</button>
                    <button type="button" onClick={stopCamera} style={{flex:1,padding:10,border:"none",borderRadius:8,background:"#e2e8f0",color:"#0f172a",fontWeight:700,cursor:"pointer",fontFamily:FONT}}>Close</button>
                  </div>
                </div>
              )}
              {faceImage && (
                <div style={{textAlign:"center"}}>
                  <img src={faceImage} alt="captured" style={{width:120,height:120,objectFit:"cover",borderRadius:12,marginTop:8,border:"2px solid #0a2540"}} />
                  <p style={{fontSize:12,color:"#0a2540",fontWeight:700,margin:"6px 0"}}>Face captured successfully</p>
                  <button type="button" onClick={()=>{setFaceImage(""); setFaceDescriptor(null);}} style={{padding:"6px 12px",border:"none",borderRadius:8,background:"white",cursor:"pointer",fontWeight:600,fontFamily:FONT}}>Retake</button>
                </div>
              )}
            </div>
          )}
          <button className="btn" onClick={doAuth} disabled={loading} style={{background:"#dc2626",fontFamily:FONT}}>{loading ? "Please wait..." : mode==="reg"?"Register":"Login"}</button>
          <div style={{textAlign:"center",marginTop:10,fontSize:12,fontWeight:600,color:"#dc2626"}}>{msg}</div>
        </div>
      </div>
    </div></div>
  );

  if (page === "dash") return (
    <div className="page" style={{fontFamily:FONT,background:"#f8fafc"}}><div className="dash-wrap">
      <div style={{background:"white",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 22px",borderBottom:"1px solid #e2e8f0",position:"sticky",top:0,zIndex:10}}>
        <div style={{display:"flex",gap:6,alignItems:"center"}}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginRight:10}}><div style={{width:36,height:36,borderRadius:"50%",background:"#c81e1e",color:"white",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800}}>S</div><div><b style={{fontSize:18,color:"#0a2540"}}>SURABHI</b><div style={{fontSize:10,color:"#64748b"}}>Group of Institutions</div></div></div>
          <NavButton active={page==="dash"} onClick={()=>setPage("dash")}>Dashboard</NavButton>
          <NavButton active={page==="cal"} onClick={()=>{setPage("cal"); loadAttendance(); loadForms();}}>Attendance</NavButton>
          <NavButton active={page==="cal"} onClick={()=>{setPage("cal"); loadForms();}}>Calendar</NavButton>
          <NavButton active={page==="cal"} onClick={()=>{setPage("cal"); loadForms();}}>Forms</NavButton>
          <NavButton active={page==="home"} onClick={()=>setPage("home")}>Home</NavButton>
        </div>
        <div style={{display:"flex",gap:12,alignItems:"center"}}><span style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer"}} onClick={()=>setShowProfile(true)}>Welcome back, <b>{user?.name || name || "Paras Yadav"}</b> <span style={{width:36,height:36,borderRadius:"50%",background:"#0a2540",color:"white",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800}}>{initials}</span></span></div>
      </div>
      <div style={{display:"flex",gap:20,padding:22}}>
        <div style={{width:300,flexShrink:0}}>
          <div style={{background:"white",borderRadius:12,overflow:"hidden",border:"1px solid #e2e8f0"}}>
            <div style={{background:"#0a2540",padding:"24px 16px",textAlign:"center",color:"white"}}>
              <div style={{width:85,height:85,borderRadius:"50%",background:"white",color:"#0a2540",fontSize:28,fontWeight:800,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto"}}>{initials}</div>
              <h2 style={{marginTop:10,fontSize:20}}>{user?.name || name || "Paras Yadav"}</h2><p style={{fontSize:12,opacity:0.8}}>2nd Year • Computer Science</p>
            </div>
            <div style={{padding:16}}>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12,padding:"8px 0",borderBottom:"1px solid #f1f5f9"}}><span style={{color:"#64748b"}}>Roll No</span><b>{roll_no || "102"}</b></div>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12,padding:"8px 0",borderBottom:"1px solid #f1f5f9"}}><span style={{color:"#64748b"}}>Branch</span><b>{branch}</b></div>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12,padding:"8px 0"}}><span style={{color:"#64748b"}}>Year</span><b>{year}</b></div>
              <div style={{marginTop:10}}><PrimaryButton onClick={()=>setShowProfile(true)}>View Full Profile</PrimaryButton></div>
              <div style={{marginTop:8}}><SecondaryButton onClick={downloadReport}>Download Report</SecondaryButton></div>
            </div>
          </div>
          <div style={{background:"white",color:"#0a2540",borderRadius:12,padding:16,marginTop:14,border:"1px solid #e2e8f0"}}><div style={{display:"flex",justifyContent:"space-between"}}><span style={{fontWeight:700}}>Attendance Streak</span><span style={{background:"#fee2e2",color:"#dc2626",padding:"2px 8px",borderRadius:20,fontSize:11,fontWeight:700}}>7 Days</span></div><h1 style={{fontSize:32,margin:"10px 0",color:"#0a2540"}}>7 Days</h1><p style={{fontSize:11,color:"#64748b"}}>Consistent attendance for 7 days</p></div>
        </div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14}}>
            <div style={{background:"white",border:"1px solid #e2e8f0",color:"#0a2540",padding:18,borderRadius:12}}><span style={{fontSize:12,color:"#64748b"}}>Overall Attendance</span><h1 style={{color:"#0a2540"}}>86%</h1><small style={{color:"#64748b"}}>Present this month</small></div>
            <div style={{background:"white",border:"1px solid #e2e8f0",color:"#0a2540",padding:18,borderRadius:12}}><span style={{fontSize:12,color:"#64748b"}}>Attendance Streak</span><h1 style={{color:"#0a2540"}}>7 Days</h1><small style={{color:"#64748b"}}>Keep it going</small></div>
            <div style={{background:"white",border:"1px solid #e2e8f0",color:"#0a2540",padding:18,borderRadius:12}}><span style={{fontSize:12,color:"#64748b"}}>Pending Forms</span><h1 style={{color:"#0a2540"}}>{forms.filter(f=>f.status==="PENDING").length}</h1><small style={{color:"#64748b"}}>Awaiting approval</small></div>
          </div>
          <h4 style={{margin:"16px 0 10px",color:"#0a2540"}}>Quick Actions</h4>
          <div className="grid">
            <ActionCard icon="F" title="Mark Attendance" desc="Face Recognition with Live Camera" onClick={()=>{setShowFace(true); setScanMsg(""); setDistance(null); setTimeout(startScanCamera, 200);}} />
            <ActionCard icon="C" title="View Calendar" desc="Daily and monthly record" onClick={()=>{setPage("cal"); loadAttendance();}} />
            <ActionCard icon="A" title="Applied Forms" desc="Scholarship, Leave and Other" onClick={()=>{setPage("cal"); loadForms();}} />
            <ActionCard icon="P" title="Profile" desc="View full profile" onClick={()=>setShowProfile(true)} />
            <ActionCard icon="L" title="Change Password" desc="Update securely" onClick={()=>setShowPass(true)} />
            <ActionCard icon="R" title="Download Report" desc="PDF and CSV" onClick={downloadReport} />
          </div>
          <div style={{background:"white",borderRadius:12,padding:16,marginTop:14,border:"1px solid #e2e8f0"}}>
            <h4 style={{color:"#0a2540"}}>Attendance by Subject</h4>
            {[{n:"Mathematics",p:92,c:"#dc2626"},{n:"Computer Science",p:88,c:"#0a2540"},{n:"Physics",p:78,c:"#c2410c"},{n:"English",p:95,c:"#0a2540"}].map(s=>(
              <div key={s.n} style={{marginTop:12}}><div style={{display:"flex",justifyContent:"space-between",fontSize:12}}><span>{s.n}</span><b>{s.p}%</b></div><div style={{height:8,background:"#f1f5f9",borderRadius:10,marginTop:5}}><div style={{width:`${s.p}%`,height:"100%",background:s.c,borderRadius:10}}></div></div></div>
            ))}
          </div>
        </div>
      </div>
      {showProfile && <ProfileModal/>}
      {showPass && <Modal onClose={()=>setShowPass(false)}><div style={{padding:24}}><h3 style={{color:"#0a2540"}}>Change Password</h3><label>Old Password</label><input type="password" value={oldPass} onChange={e=>setOldPass(e.target.value)} /><label>New Password</label><input type="password" value={newPass} onChange={e=>setNewPass(e.target.value)} /><button className="btn" onClick={changePassword} style={{background:"#dc2626"}}>Update Password</button></div></Modal>}
      {showFace && <Modal onClose={()=>{setShowFace(false); stopScanCamera();}}><div style={{padding:24,textAlign:"center"}}>
        <h3 style={{color:"#0a2540"}}>Face and GPS Attendance</h3>
        <video ref={scanVideoRef} autoPlay playsInline style={{width:"100%",borderRadius:12,background:"black",marginTop:10}} />
        <p style={{fontSize:12,margin:"10px 0",minHeight:18,color:"#64748b"}}>{scanMsg}</p>
        {distance !== null && <p style={{fontSize:12,fontWeight:700,color:"#0a2540"}}>Distance: {distance}m (Must be within 100m)</p>}
        <div style={{display:"flex",gap:8}}>
          <button className="btn" onClick={checkDistanceOnly} style={{flex:1,background:"#0a2540"}}>Check Distance</button>
          <button className="btn" onClick={markAttendance} disabled={loading} style={{flex:1,background:"#dc2626"}}>{loading ? "Checking..." : "Mark Attendance"}</button>
        </div>
        <button onClick={()=>{setShowFace(false); stopScanCamera();}} style={{marginTop:10,padding:"8px 16px",border:"none",background:"#e2e8f0",borderRadius:8,cursor:"pointer",fontFamily:FONT}}>Close</button>
      </div></Modal>}
    </div></div>
  );

  return (
    <div className="page" style={{fontFamily:FONT,background:"#f8fafc"}}><div className="dash-wrap">
      <div style={{background:"white",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 22px",borderBottom:"1px solid #e2e8f0"}}>
        <div style={{display:"flex",gap:6,alignItems:"center"}}><b style={{color:"#0a2540",marginRight:10}}>SURABHI</b>
          <NavButton active={page==="dash"} onClick={()=>setPage("dash")}>Dashboard</NavButton>
          <NavButton active={page==="cal"} onClick={()=>{setPage("cal"); loadAttendance();}}>Attendance</NavButton>
          <NavButton active={page==="cal"} onClick={()=>{setPage("cal")}}>Calendar</NavButton>
          <NavButton active={page==="home"} onClick={()=>setPage("home")}>Home</NavButton>
        </div>
        <button onClick={()=>setPage("dash")} style={{padding:"8px 16px",border:"none",background:"#dc2626",color:"white",borderRadius:8,cursor:"pointer",fontFamily:FONT}}>Back to Dashboard</button>
      </div>
      <div style={{padding:22}}>
        <div style={{background:"white",borderRadius:12,padding:22,border:"1px solid #e2e8f0"}}>
          <div style={{display:"flex",justifyContent:"space-between"}}><h2 style={{color:"#0a2540"}}>Attendance</h2><span style={{color:"#64748b"}}>Oct 2024</span></div>
          <div style={{background:"#f8fafc",padding:16,borderRadius:12,margin:"16px 0",border:"1px solid #e2e8f0"}}><small style={{color:"#64748b"}}>Attendance Percentage</small><h1 style={{color:"#0a2540",margin:0,fontSize:36}}>87%</h1></div>
          <div className="cal-grid">
            <div className="cal"><b>October 2024</b><div className="dates">{[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31].map(d=><div key={d} className={d===20?"today":d===5?"absent":"present"}>{d}</div>)}</div></div>
            <div className="forms"><b>Applied Forms</b><label>Apply New Form</label><select value={formType} onChange={e=>setFormType(e.target.value)}><option>Scholarship Form</option><option>Leave Form</option><option>Exam Form</option><option>Bonafide Certificate</option></select><button className="btn" onClick={applyForm} style={{background:"#dc2626"}}>Apply Form</button><div style={{marginTop:12}}>{forms.map(f=><div key={f.id} style={{padding:"8px 0",fontSize:12}}>{f.form_type} - <b>{f.status}</b></div>)}</div></div>
          </div>
        </div>
      </div>
    </div></div>
  );
}