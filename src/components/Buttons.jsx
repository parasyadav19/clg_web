// src/components/Buttons.jsx
export function PrimaryButton({ children, onClick }) {
  return <button onClick={onClick} style={{width:"100%",padding:"12px",border:"none",borderRadius:"10px",background:"#4f46e5",color:"white",fontWeight:700,cursor:"pointer",fontSize:"14px"}}>{children}</button>;
}

export function SecondaryButton({ children, onClick }) {
  return <button onClick={onClick} style={{width:"100%",padding:"11px",border:"1px solid #cbd5e1",borderRadius:"10px",background:"white",color:"#0f172a",fontWeight:700,cursor:"pointer",fontSize:"14px"}}>{children}</button>;
}

export function NavButton({ children, active, onClick }) {
  return <button onClick={onClick} style={{border:"none",background: active ? "#eef2ff" : "transparent",color: active ? "#4f46e5" : "#64748b",padding:"8px 14px",borderRadius:"10px",fontWeight: active ? 800 : 500,cursor:"pointer",fontSize:"14px"}}>{children}</button>;
}

export function ActionCard({ icon, title, desc, onClick }) {
  return <div onClick={onClick} style={{background:"linear-gradient(135deg,#6366f1,#a855f7)",color:"white",padding:"18px",borderRadius:"14px",cursor:"pointer",minHeight:"120px"}}><div style={{fontSize:22}}>{icon}</div><h4 style={{marginTop:10}}>{title}</h4><p style={{fontSize:12,opacity:.85,marginTop:4}}>{desc}</p></div>;
}