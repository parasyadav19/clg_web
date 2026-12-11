// src/components/Landing.jsx
import { useState } from "react";

export default function Landing({ onLogin, onRegister }) {
  const go = onLogin || (() => {});
  const empty = () => {};
  const [showDept, setShowDept] = useState(false);

  const departments = [
    { name: "All Departments", icon: "🎓", desc: "Sabhi courses ek jagah" },
    { name: "Computer Science & Engineering", icon: "💻", desc: "B.Tech CSE - Coding, Software, AI" },
    { name: "Mechanical Engineering", icon: "⚙️", desc: "B.Tech Mechanical - Machines, Design" },
    { name: "Civil Engineering", icon: "🏗️", desc: "B.Tech Civil - Construction, Structure" },
    { name: "Electrical & Electronics Engineering", icon: "⚡", desc: "B.Tech EEE - Power, Circuits" },
    { name: "Master of Business Administration", icon: "📊", desc: "MBA - Management, Business" },
    { name: "B.Pharma", icon: "💊", desc: "Bachelor of Pharmacy" },
    { name: "D.Pharma", icon: "💉", desc: "Diploma in Pharmacy" },
    { name: "Data Science", icon: "📈", desc: "Data, Analytics, Python" },
    { name: "Artificial Intelligence and Machine Learning (AIML)", icon: "🤖", desc: "AI, ML, Deep Learning" },
  ];

  const companies = [
    { name: "HP", color: "#0096D6", letter: "hp" },
    { name: "Honda", color: "#CC0000", letter: "H" },
    { name: "Hyundai", color: "#002C5F", letter: "H" },
    { name: "TATA", color: "#1E3A8A", letter: "T" },
    { name: "Idea", color: "#FFD100", letter: "Idea" },
    { name: "L&T", color: "#003087", letter: "L&T" },
    { name: "LG", color: "#A50034", letter: "LG" },
    { name: "HDFC BANK", color: "#004B8D", letter: "HDFC" },
  ];

  const placedStudents = [
    { name: "Akash Kori", company: "Pradeek IT & Engineering Services", pkg: "Package - 3 LPA", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400" },
    { name: "Ram Sharma", company: "Pradeek IT & Engineering Services", pkg: "Package - 3 LPA", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400" },
    { name: "Rohit Dhanwashi", company: "Pradeek IT & Engineering Services", pkg: "Package - 3 LPA", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400" },
    { name: "Rahul Kumar Yadav", company: "Kishore Industries Pvt Ltd", pkg: "Package - 3 LPA", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400" },
    { name: "Prince Kumar", company: "Kishore Industries Pvt Ltd", pkg: "Package - 3 LPA", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400" },
    { name: "Shivam Bardewar", company: "Kishore Industries Pvt Ltd", pkg: "Package - 3 LPA", img: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=400" },
  ];

  return (
    <div style={{background:"white",fontFamily:"'Plus Jakarta Sans',sans-serif",overflowX:"hidden"}}>

      {/* ===== 1. TOP BLUE PATTI ===== */}
      <div style={{background:"#0a2540",color:"white",display:"flex",justifyContent:"space-between",padding:"10px 32px",fontSize:13}}>
        <span>✉️ Email: surabhi.cet@gmail.com</span>
        <span>📞 Call: 000000000</span>
      </div>

      {/* ===== 2. NAVBAR - SIRF 5 BUTTON ===== */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 32px",background:"white",position:"sticky",top:0,zIndex:50,boxShadow:"0 1px 10px rgba(0,0,0,0.05)",gap:16}}>
        <div style={{display:"flex",alignItems:"center",gap:10,cursor:"pointer",flexShrink:0}} onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>
          <div style={{width:44,height:44,borderRadius:"50%",background:"#c81e1e",color:"white",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:20}}>S</div>
          <div><b style={{fontSize:22,color:"#0a2540",letterSpacing:1}}>SURABHI</b><div style={{fontSize:11,color:"#64748b"}}>Group of Institutions</div><div style={{fontSize:9,color:"#94a3b8"}}>Approved by AICTE, PCI, New Delhi & Affiliated by RGPV</div></div>
        </div>
        <div style={{display:"flex",gap:10,fontSize:14,fontWeight:600,color:"#0f172a",alignItems:"center",flexWrap:"wrap",justifyContent:"center"}}>
          <span style={{color:"#c81e1e",cursor:"pointer",padding:"10px 16px",background:"#fee2e2",borderRadius:"10px"}} onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>Home</span>
          <div style={{position:"relative"}} onMouseEnter={()=>setShowDept(true)} onMouseLeave={()=>setShowDept(false)}>
            <span style={{cursor:"pointer",padding:"10px 16px",display:"block",color: showDept ? "#c81e1e" : "#0f172a"}} onClick={()=>document.getElementById("departments")?.scrollIntoView({behavior:"smooth"})}>Departments ▾</span>
            {showDept && (
              <div style={{position:"absolute",top:"100%",left:0,width:340,background:"white",borderRadius:12,boxShadow:"0 20px 40px rgba(0,0,0,0.15)",padding:"10px 0",zIndex:100,border:"1px solid #e2e8f0"}}>
                {departments.map((d,i)=>(
                  <div key={i} onClick={()=>{setShowDept(false);document.getElementById("departments")?.scrollIntoView({behavior:"smooth"})}} style={{padding:"10px 18px",cursor:"pointer",fontSize:14,fontWeight:600,background: i===0 ? "#fff7ed" : "white"}}>{d.name}</div>
                ))}
              </div>
            )}
          </div>
          {/* OUR PLACEMENTS - AB KHALI NAHI, FULL SECTION PE JAYEGA */}
          <span style={{cursor:"pointer",padding:"10px 16px"}} onClick={()=>document.getElementById("placements")?.scrollIntoView({behavior:"smooth"})}>Our Placements</span>
          <span style={{cursor:"pointer",padding:"10px 16px"}} onClick={()=>document.getElementById("features")?.scrollIntoView({behavior:"smooth"})}>Infrastructure</span>
          <span onClick={go} style={{cursor:"pointer",background:"#4f46e5",color:"white",padding:"10px 20px",borderRadius:"10px",whiteSpace:"nowrap"}}>👤 Student Profile</span>
        </div>
      </div>

      {/* ===== 3. HERO ===== */}
      <div style={{display:"flex",minHeight:520,background:"#c2410c"}}>
        <div style={{flex:1.2,position:"relative",minHeight:320}}>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRJp_QZqPEtjhUU8nADdgjur7UmklRwEVlTWwc-Zem1_B7LazfnK4Hxxo&s=10" alt="College" style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}} />
          <div style={{position:"absolute",bottom:0,left:0,right:0,background:"linear-gradient(transparent, rgba(154,52,18,0.95))",color:"white",padding:"30px 20px",fontSize:16,lineHeight:1.5}}>
            SURABHI COLLEGE OF ENGINEERING & TECHNOLOGY have these<br/>...allow students to study in our College and have<br/>best faculty for every department
          </div>
        </div>
        <div style={{flex:1,background:"#c2410c",color:"white",padding:"36px 32px",position:"relative"}}>
          <div style={{display:"flex",alignItems:"center",gap:16}}>
            <div style={{width:90,height:90,flexShrink:0,borderRadius:"50%",background:"#dc2626",border:"3px solid #facc15",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",fontWeight:800,textAlign:"center",fontSize:11}}>🎓<br/>SURABHI<br/><span style={{fontSize:8}}>One Step Ahead</span></div>
            <div><h1 style={{fontSize:52,lineHeight:1,fontWeight:300}}>SURABHI</h1><h2 style={{fontSize:28,fontWeight:600}}>Group of Institutions</h2><p style={{fontSize:13,marginTop:8,opacity:.9}}>Approved by AICTE, PCI, New Delhi & Affiliated by RGPV</p></div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:20,marginTop:36}}>
            <div style={{width:130,height:130,background:"white",color:"#9a3412",clipPath:"polygon(50% 0%, 61% 10%, 75% 5%, 80% 18%, 95% 20%, 90% 35%, 100% 45%, 90% 55%, 95% 70%, 80% 75%, 75% 90%, 60% 85%, 50% 100%, 40% 85%, 25% 90%, 20% 75%, 5% 70%, 10% 55%, 0% 45%, 10% 35%, 5% 20%, 20% 18%, 25% 5%, 40% 10%)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",fontWeight:800,textAlign:"center"}}><span>#1</span><span>COLLEGE</span></div>
            <div style={{background:"#dc2626",padding:"16px 28px",borderRadius:10,transform:"rotate(-8deg)",boxShadow:"0 10px 30px rgba(0,0,0,0.3)",textAlign:"center"}}><div style={{fontSize:32,fontWeight:800}}>10+</div><div style={{fontSize:26,fontWeight:800}}>COURSES</div></div>
          </div>
          <p style={{color:"#facc15",fontSize:20,marginTop:28}}>For more details please visit our website</p>
          <button onClick={go} style={{position:"absolute",right:20,bottom:20,width:56,height:56,borderRadius:"50%",border:"none",background:"white",fontSize:22,cursor:"pointer"}}>→</button>
        </div>
      </div>

      {/* ===== 4. ABOUT US ===== */}
      <div id="about" style={{display:"flex",gap:32,padding:"50px 32px",maxWidth:1200,margin:"0 auto",alignItems:"center"}}>
        <div style={{flex:1.2}}>
          <div style={{color:"#dc2626",fontWeight:800,fontSize:13,letterSpacing:2}}>ABOUT US</div>
          <h2 style={{fontSize:32,marginTop:10,lineHeight:1.2}}>SURABHI <span style={{color:"#dc2626"}}>COLLEGE OF ENGINEERING & TECHNOLOGY</span></h2>
          <div style={{width:60,height:4,background:"#dc2626",margin:"14px 0"}}></div>
          <p style={{fontSize:14,lineHeight:1.8,color:"#475569"}}>SURABHI promotes a culture of meritocracy, talent and creativity. The SURABHI institutions are guided by its core values, where teachers are mentors and students are stakeholders. The institution takes great pride in the fact that it is committed to promoting academic excellence, creativity and personal growth in students, providing a comprehensive education that prepares them for success in their careers and in life.</p>
          <button onClick={go} style={{marginTop:18,padding:"12px 24px",background:"#dc2626",color:"white",border:"none",borderRadius:8,fontWeight:700,cursor:"pointer"}}>Student Profile →</button>
        </div>
        <div style={{flex:1,position:"relative"}}>
          <img src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1000" alt="Campus" style={{width:"100%",height:280,objectFit:"cover",borderRadius:16}} />
          <div style={{position:"absolute",bottom:-14,left:16,right:16,background:"#0a2540",color:"white",padding:"14px",borderRadius:12,display:"flex",justifyContent:"space-between",alignItems:"center"}}><b>BUILDING A BETTER WORLD</b><span style={{background:"#dc2626",width:36,height:36,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center"}}>S</span></div>
        </div>
      </div>

      {/* ===== 4.5 DEPARTMENTS SECTION ===== */}
      <div id="departments" style={{padding:"40px 32px",maxWidth:1200,margin:"0 auto"}}>
        <div style={{color:"#dc2626",fontWeight:800,fontSize:13,letterSpacing:2}}>OUR DEPARTMENTS</div>
        <h2 style={{fontSize:32,marginTop:8}}>Choose Your Department</h2>
        <p style={{color:"#64748b",fontSize:14,marginTop:6}}>Surabhi Group of Institutions me ye saare departments available hai.</p>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16,marginTop:22}}>
          {departments.slice(1).map((d,i)=>(
            <div key={i} onClick={go} style={{background:"white",border:"1px solid #e2e8f0",borderRadius:16,padding:20,cursor:"pointer",boxShadow:"0 4px 20px rgba(0,0,0,0.05)"}}>
              <div style={{width:52,height:52,borderRadius:"50%",background:"#fee2e2",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24}}>{d.icon}</div>
              <h3 style={{marginTop:12,fontSize:16,lineHeight:1.3}}>{d.name}</h3>
              <p style={{fontSize:13,color:"#64748b",marginTop:6}}>{d.desc}</p>
              <span style={{color:"#dc2626",fontSize:13,fontWeight:700}}>View Details →</span>
            </div>
          ))}
        </div>
      </div>

      {/* ===== 5. OUR PLACEMENTS - FULL SIZE SCREEN, CHHOTA NAHI ===== */}
      <div id="placements" style={{width:"100%",background:"white",padding:"0 0 60px 0"}}>
        {/* Banner - Full Width */}
        <div style={{position:"relative",width:"100%",height:220,overflow:"hidden"}}>
          <img src="https://images.unsplash.com/photo-1562774053-701939374585?w=1600" style={{width:"100%",height:"100%",objectFit:"cover"}} alt="Our Placement" />
          <div style={{position:"absolute",top:0,left:0,right:0,bottom:0,background:"rgba(0,0,0,0.55)",display:"flex",alignItems:"center",justifyContent:"center"}}>
            <h2 style={{color:"white",fontSize:42,fontWeight:700}}>Our Placement</h2>
          </div>
        </div>

        {/* Company Logos - Full Width */}
        <div style={{maxWidth:1400,margin:"0 auto",padding:"50px 40px 20px"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:0,border:"1px solid #f1f5f9"}}>
            {companies.map((c,i)=>(
              <div key={i} style={{height:130,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",borderRight: (i+1)%4!==0 ? "1px solid #f1f5f9" : "none",borderBottom: i<4 ? "1px solid #f1f5f9" : "none",background:"white"}}>
                <div style={{fontSize:42,fontWeight:900,color:c.color,letterSpacing:1,lineHeight:1}}>{c.letter}</div>
                <div style={{fontSize:11,color:"#94a3b8",marginTop:6,letterSpacing:2}}>{c.name}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Placement Drive 2025 - Full Width */}
        <div style={{maxWidth:1400,margin:"0 auto",padding:"30px 40px 0",textAlign:"center"}}>
          <h2 style={{fontSize:34,fontWeight:700}}>Placement Drive 2025</h2>
          <div style={{width:50,height:4,background:"#dc2626",margin:"10px auto 30px",borderRadius:10}}></div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:28,textAlign:"center"}}>
            {placedStudents.map((s,i)=>(
              <div key={i} style={{background:"white"}}>
                <div style={{background:"#cbd5e1",width:"100%",height:320,overflow:"hidden",display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <img src={s.img} alt={s.name} style={{width:"100%",height:"100%",objectFit:"cover"}} />
                </div>
                <div style={{padding:"16px 10px"}}>
                  <b style={{fontSize:16}}>{s.name}</b>
                  <div style={{fontSize:12,color:"#475569",marginTop:4}}>{s.company}</div>
                  <div style={{fontSize:12,color:"#dc2626",fontWeight:700,marginTop:2}}>{s.pkg}</div>
                </div>
              </div>
            ))}
          </div>
          <button onClick={go} style={{marginTop:30,background:"#dc2626",color:"white",border:"none",padding:"14px 36px",borderRadius:8,fontWeight:700,cursor:"pointer",fontSize:15}}>Apply for Placement → Student Profile</button>
        </div>
      </div>

      {/* ===== 6. LATEST NEWS ===== */}
      <div style={{padding:"20px 32px 10px",maxWidth:1200,margin:"0 auto"}}>
        <h2 style={{fontSize:28}}>Latest News</h2>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:18,marginTop:16}}>
          {[
            {img:"https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800",d:"26 May",t:"Education Reforms and the Future of Learning"},
            {img:"https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800",d:"26 May",t:"Internship and Skill Development Programs"},
            {img:"https://images.unsplash.com/photo-1552664730-d307ca884978?w=800",d:"26 May",t:"Start-up Ecosystem and Industry Collaboration"},
          ].map((n,i)=>(
            <div key={i} style={{background:"white",borderRadius:14,overflow:"hidden",boxShadow:"0 4px 20px rgba(0,0,0,0.08)"}}>
              <div style={{position:"relative"}}><img src={n.img} style={{width:"100%",height:170,objectFit:"cover"}} alt="" /><span style={{position:"absolute",top:10,left:10,background:"#dc2626",color:"white",fontSize:12,fontWeight:700,padding:"5px 10px",borderRadius:20}}>{n.d}</span></div>
              <div style={{padding:16}}><h3 style={{fontSize:16}}>{n.t}</h3><p style={{fontSize:12,color:"#64748b",marginTop:8}}>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p><span onClick={empty} style={{color:"#dc2626",fontSize:13,fontWeight:700,cursor:"pointer"}}>Read More</span></div>
            </div>
          ))}
        </div>
        <div style={{textAlign:"center",margin:"20px 0"}}><button onClick={empty} style={{background:"#dc2626",color:"white",border:"none",padding:"12px 28px",borderRadius:8,fontWeight:700,cursor:"pointer"}}>View All News →</button></div>
      </div>

      {/* ===== 7. FEATURES / INFRASTRUCTURE ===== */}
      <div id="features" style={{background:"#0a2540",color:"white",padding:"40px 32px"}}>
        <div style={{maxWidth:1200,margin:"0 auto"}}>
          <div style={{color:"#facc15",fontWeight:800,fontSize:13,letterSpacing:2}}>FEATURES WE PRESENT</div>
          <h2 style={{fontSize:30,marginTop:8}}>The infrastructure we supply</h2>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:16,marginTop:22}}>
            {[
              {icon:"🏛️",t:"Our Infrastructure",d:"World class infrastructure with modern classrooms, labs and smart campus for every student."},
              {icon:"📚",t:"Our Library",d:"A well-stocked library with books, journals and e-resources for all branches."},
              {icon:"🏠",t:"Our Hostel",d:"Comfortable furnished hostel for girls and boys with mess and 24x7 security."},
              {icon:"🚌",t:"Our Transport",d:"Bus facility for pick-n-drop from all major locations in Bhopal."},
            ].map((f,i)=>(
              <div key={i} style={{background:"white",color:"#0f172a",borderRadius:16,padding:20}}>
                <div style={{width:52,height:52,borderRadius:"50%",background:"#fee2e2",color:"#dc2626",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24}}>{f.icon}</div>
                <h3 style={{marginTop:12}}>{f.t}</h3><p style={{fontSize:13,color:"#64748b",marginTop:6,lineHeight:1.6}}>{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== 8. ADMISSION BANNER ===== */}
      <div style={{background:"#0a2540",color:"white",display:"flex",alignItems:"center",padding:"30px 32px",gap:24}}>
        <img src="https://images.unsplash.com/photo-1544717305-2782549b5136?w=800" alt="" style={{width:280,height:180,objectFit:"cover",borderRadius:16}} />
        <div style={{flex:1}}><h2 style={{fontSize:26}}>We can help you with your Admission process.</h2><p style={{fontSize:13,opacity:.8,marginTop:6}}>Admissions open for B.Tech, M.Tech, MBA, Polytechnic and more.</p></div>
        <button onClick={go} style={{background:"#dc2626",color:"white",border:"none",padding:"14px 28px",borderRadius:8,fontWeight:700,cursor:"pointer"}}>Student Profile →</button>
      </div>

      {/* ===== 9. CALL US ===== */}
      <div style={{padding:"30px 32px",maxWidth:1200,margin:"0 auto"}}>
        <h2 style={{textAlign:"center"}}>Call Us For Admission</h2>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14,marginTop:18}}>
          {[
            ["Prof. nnnnnnn","+91 123400000"],["Vice Chairperson ","+91 98750 00000"],["Dr. hhhhhh","+91 92340 00000"],
            ["nnnnnnnn","+91 1230 00000"],["Prof. Cccccccc","+91 997540 00000"],["Asst. Prof. Khhhgggg ","+91 93450 00000"],
          ].map(([n,p],i)=>(
            <div key={i} style={{background:"#dc2626",color:"white",padding:16,borderRadius:12,textAlign:"center"}}><div style={{fontSize:22}}>📞</div><b style={{fontSize:14}}>{n}</b><div style={{fontSize:13,marginTop:4}}>{p}</div></div>
          ))}
        </div>
      </div>

      {/* ===== 10. FOOTER ===== */}
      <div style={{background:"#f8fafc",padding:"36px 32px",display:"grid",gridTemplateColumns:"1.2fr 1fr 1fr 1fr",gap:24,borderTop:"1px solid #e2e8f0"}}>
        <div><div style={{display:"flex",gap:10,alignItems:"center"}}><div style={{width:44,height:44,borderRadius:"50%",background:"#c81e1e",color:"white",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800}}>S</div><b style={{fontSize:20}}>SURABHI</b></div><p style={{fontSize:13,color:"#64748b",marginTop:10,lineHeight:1.6}}>Achieve Your Professional Goals with Surabhi Group of Institutions. Smart Attendance with Face Recognition.</p></div>
        <div><h4>Contact Details</h4><p style={{fontSize:13,color:"#64748b",marginTop:10,lineHeight:1.8}}>📍 Surabhi Nagar, Bhopal, MP<br/>✉️ surabhi.cet@gmail.com<br/>📞 0755-2885242</p></div>
        <div><h4>Quick Links</h4><p style={{fontSize:13,color:"#64748b",marginTop:10,lineHeight:2}}>Careers<br/>Our Placements<br/>Our Department<br/>Gallery<br/>Latest News<br/>Our Events</p></div>
        <div><h4>Locate Us</h4><div style={{background:"#e2e8f0",height:140,borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",marginTop:10,fontSize:13,color:"#64748b"}}>📍 Google Map - Bhopal</div></div>
      </div>
      <div style={{background:"#0a2540",color:"white",textAlign:"center",padding:"12px",fontSize:12}}>Copyright 20 26 Surabhi Group of Institutions . All Rights Reserved</div>

      <div style={{position:"fixed",right:0,top:"40%",background:"#dc2626",color:"white",padding:"10px 6px",writingMode:"vertical-rl",borderRadius:"8px 0 0 8px",fontWeight:700,fontSize:13,zIndex:60,cursor:"pointer"}} onClick={go}>Enquiry Now</div>
      <div style={{position:"fixed",right:16,bottom:16,width:52,height:52,borderRadius:"50%",background:"#22c55e",color:"white",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,zIndex:60,cursor:"pointer"}} onClick={go}>💬</div>
    </div>
  );
}