export function PrimaryButton({ children, onClick }) {
  return <button onClick={onClick} style={{width:"100%",padding:"12px",border:"none",borderRadius:"8px",background:"#dc2626",color:"white",fontWeight:700,cursor:"pointer",fontSize:"14px",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{children}</button>;
}

export function SecondaryButton({ children, onClick }) {
  return <button onClick={onClick} style={{width:"100%",padding:"11px",border:"1px solid #e2e8f0",borderRadius:"8px",background:"white",color:"#0f172a",fontWeight:700,cursor:"pointer",fontSize:"14px",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{children}</button>;
}

export function NavButton({ children, active, onClick }) {
  return <button onClick={onClick} style={{border:"none",background: active ? "#fee2e2" : "transparent",color: active ? "#dc2626" : "#64748b",padding:"8px 14px",borderRadius:"8px",fontWeight: active ? 700 : 500,cursor:"pointer",fontSize:"14px",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{children}</button>;
}

export function ActionCard({ icon, title, desc, onClick }) {
  return <div onClick={onClick} style={{background:"white",border:"1px solid #e2e8f0",color:"#0f172a",padding:"20px",borderRadius:"12px",cursor:"pointer",minHeight:"120px",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
    <div style={{width:48,height:48,borderRadius:"50%",background:"#fee2e2",color:"#dc2626",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>{icon}</div>
    <h4 style={{marginTop:12,fontSize:15,color:"#0a2540"}}>{title}</h4>
    <p style={{fontSize:12,color:"#64748b",marginTop:4,lineHeight:1.5}}>{desc}</p>
  </div>;
}