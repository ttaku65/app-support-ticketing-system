import { useMemo, useState } from "react";
import { Activity, AlertCircle, Bell, CheckCircle2, Clock3, Filter, LayoutDashboard, LifeBuoy, Plus, Search, Settings, ShieldAlert, Ticket, Users, X } from "lucide-react";

type Priority = "Critical" | "High" | "Medium" | "Low";
type Status = "Open" | "In Progress" | "Pending" | "Resolved" | "Closed";
type Incident = { id:string; title:string; customer:string; category:string; priority:Priority; severity:string; status:Status; assignee:string; created:string; response:string; escalated:boolean; description:string };
const seed: Incident[] = [
 {id:"INC-1048",title:"ERP login authentication failing",customer:"Northstar Logistics",category:"Access & Authentication",priority:"Critical",severity:"SEV-1",status:"In Progress",assignee:"M. Wilson",created:"Today, 09:12",response:"00:18 left",escalated:true,description:"Several users cannot sign in to the ERP application after the latest identity provider update."},
 {id:"INC-1047",title:"Invoice export returns a system error",customer:"Apex Consulting",category:"Finance & Reporting",priority:"High",severity:"SEV-2",status:"Open",assignee:"Unassigned",created:"Today, 08:46",response:"00:42 left",escalated:false,description:"The customer receives an error when exporting monthly invoices to PDF."},
 {id:"INC-1046",title:"New employee permissions not applied",customer:"Greenfield Retail",category:"User Permissions",priority:"Medium",severity:"SEV-3",status:"Pending",assignee:"J. Patel",created:"Yesterday, 16:30",response:"Met",escalated:false,description:"A new employee account is active but the requested finance permissions are missing."},
 {id:"INC-1045",title:"Data synchronisation delayed",customer:"Meridian Health",category:"Integration",priority:"High",severity:"SEV-2",status:"In Progress",assignee:"A. Chen",created:"Yesterday, 14:05",response:"Met",escalated:true,description:"The overnight integration has not completed and records are not visible in reporting."},
 {id:"INC-1044",title:"Unable to update supplier contact",customer:"Blue Oak Services",category:"Data Management",priority:"Low",severity:"SEV-4",status:"Resolved",assignee:"M. Wilson",created:"12 Dec, 11:20",response:"Met",escalated:false,description:"Supplier contact details could not be edited due to a validation issue."}
];
const pClass:Record<Priority,string>={Critical:"critical",High:"high",Medium:"medium",Low:"low"};
const sClass:Record<Status,string>={Open:"open","In Progress":"progress",Pending:"pending",Resolved:"resolved",Closed:"closed"};
export default function App(){
 const [items,setItems]=useState<Incident[]>(()=>{try{return JSON.parse(localStorage.getItem("support-tickets")||"null")||seed}catch{return seed}});
 const [query,setQuery]=useState(""); const [status,setStatus]=useState("All statuses"); const [priority,setPriority]=useState("All priorities");
 const [showForm,setShowForm]=useState(false); const [selected,setSelected]=useState<Incident|null>(null);
 const [form,setForm]=useState({title:"",customer:"",category:"Access & Authentication",priority:"Medium" as Priority,severity:"SEV-3",description:""});
 const save=(next:Incident[])=>{setItems(next);localStorage.setItem("support-tickets",JSON.stringify(next));};
 const visible=useMemo(()=>items.filter(t=>[t.id,t.title,t.customer,t.assignee].join(" ").toLowerCase().includes(query.toLowerCase())&&(status==="All statuses"||t.status===status)&&(priority==="All priorities"||t.priority===priority)),[items,query,status,priority]);
 const active=items.filter(t=>!["Resolved","Closed"].includes(t.status)).length;
 const update=(id:string,patch:Partial<Incident>)=>{const next=items.map(t=>t.id===id?{...t,...patch}:t);save(next);setSelected(next.find(t=>t.id===id)||null);};
 const create=(e:React.FormEvent)=>{e.preventDefault();const n=Date.now();save([{...form,id:`INC-${String(n).slice(-5)}`,status:"Open",assignee:"Unassigned",created:"Just now",response:form.priority==="Critical"?"15 min target":form.priority==="High"?"1 hour target":"4 hour target",escalated:false},...items]);setShowForm(false);setForm({title:"",customer:"",category:"Access & Authentication",priority:"Medium",severity:"SEV-3",description:""});};
 return <div className="shell">
  <aside className="sidebar"><div className="brand"><div className="brand-icon"><LifeBuoy/></div><div><b>northstar <em>/ support</em></b><small>APPLICATION OPERATIONS</small></div></div><p className="side-label">WORKSPACE</p>
   <nav><a className="active"><LayoutDashboard/>Overview</a><a><Ticket/>All tickets <span>{active}</span></a><a><Users/>Customers</a><a><Clock3/>SLA monitoring</a><a><Activity/>Reports</a></nav>
   <div className="side-bottom"><a><Settings/>Settings</a><div className="profile"><div className="avatar">TK</div><div><b>Taku</b><small>Support analyst</small></div></div><small className="demo">PORTFOLIO DEMONSTRATION<br/>Sample data · Local browser storage</small></div>
  </aside>
  <main><header className="topbar"><span>Workspace <i>/</i> Overview</span><div><small className="demo-tag">● DEMO ENVIRONMENT</small><Bell/><div className="avatar">TK</div></div></header>
   <div className="content"><section className="welcome"><div><small className="eyebrow">APPLICATION OPERATIONS</small><h1>Support overview</h1><p>Monitor incidents, service levels and customer support activity.</p></div><button className="primary" onClick={()=>setShowForm(true)}><Plus/> Create ticket</button></section>
    <section className="stats">
     <Stat icon={<Ticket/>} label="Open tickets" value={String(active)} note="Awaiting resolution" tone="blue"/>
     <Stat icon={<ShieldAlert/>} label="Critical incidents" value={String(items.filter(t=>t.priority==="Critical"&&!["Resolved","Closed"].includes(t.status)).length)} note="Requires immediate action" tone="red"/>
     <Stat icon={<AlertCircle/>} label="Escalated" value={String(items.filter(t=>t.escalated&&!["Resolved","Closed"].includes(t.status)).length)} note="Raised to next support level" tone="amber"/>
     <Stat icon={<CheckCircle2/>} label="Resolved / closed" value={String(items.filter(t=>["Resolved","Closed"].includes(t.status)).length)} note="Completed incidents" tone="green"/>
    </section>
    <section className="panel"><div className="panel-head"><div><h2>Recent incidents</h2><p>Review and manage customer support requests.</p></div><button className="secondary" onClick={()=>{setQuery("");setStatus("All statuses");setPriority("All priorities");}}><Filter/> Reset filters</button></div>
     <div className="filters"><div className="search"><Search/><input placeholder="Search ID, title, customer..." value={query} onChange={e=>setQuery(e.target.value)}/></div><select value={status} onChange={e=>setStatus(e.target.value)}><option>All statuses</option>{["Open","In Progress","Pending","Resolved","Closed"].map(x=><option>{x}</option>)}</select><select value={priority} onChange={e=>setPriority(e.target.value)}><option>All priorities</option>{["Critical","High","Medium","Low"].map(x=><option>{x}</option>)}</select></div>
     <div className="table-wrap"><table><thead><tr><th>INCIDENT</th><th>CUSTOMER</th><th>PRIORITY</th><th>STATUS</th><th>ASSIGNED TO</th><th>RESPONSE TARGET</th></tr></thead><tbody>{visible.map(t=><tr key={t.id} onClick={()=>setSelected(t)}><td><b className="id">{t.id}</b><strong>{t.title}</strong><small>{t.category}</small></td><td>{t.customer}</td><td><span className={`pill ${pClass[t.priority]}`}>{t.priority}</span><small>{t.severity}</small></td><td><span className={`pill ${sClass[t.status]}`}>{t.status}</span>{t.escalated&&<small className="escalated">Escalated</small>}</td><td>{t.assignee}</td><td className={t.response.includes("left")?"due":""}>{t.response}</td></tr>)}{!visible.length&&<tr><td colSpan={6} className="empty">No incidents match your filters.</td></tr>}</tbody></table></div>
     <div className="table-foot">Showing {visible.length} of {items.length} incidents <span>Demo data · Changes saved in this browser</span></div>
    </section><footer>APPLICATION SUPPORT DESK · PORTFOLIO PROJECT <span>React · TypeScript · PostgreSQL integration planned</span></footer>
   </div>
  </main>
  {showForm&&<div className="backdrop"><form className="modal" onSubmit={create}><div className="modal-title"><div><small className="eyebrow">INCIDENT MANAGEMENT</small><h2>Create a support ticket</h2><p>Log a new customer issue for investigation.</p></div><button type="button" className="close" onClick={()=>setShowForm(false)}><X/></button></div>
   <label>Issue title<input required value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="e.g. Invoice export is failing"/></label><label>Customer / organisation<input required value={form.customer} onChange={e=>setForm({...form,customer:e.target.value})} placeholder="Customer name"/></label>
   <div className="form-grid"><label>Category<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{["Access & Authentication","Finance & Reporting","User Permissions","Integration","Performance","Data Management","Other"].map(x=><option>{x}</option>)}</select></label><label>Priority<select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value as Priority})}>{["Critical","High","Medium","Low"].map(x=><option>{x}</option>)}</select></label></div>
   <label>Severity<select value={form.severity} onChange={e=>setForm({...form,severity:e.target.value})}>{["SEV-1","SEV-2","SEV-3","SEV-4"].map(x=><option>{x}</option>)}</select></label><label>Issue description<textarea required rows={4} value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Describe the issue, impact and troubleshooting completed..."/></label>
   <div className="actions"><button type="button" className="secondary" onClick={()=>setShowForm(false)}>Cancel</button><button className="primary">Create incident</button></div>
  </form></div>}
  {selected&&<div className="backdrop"><div className="modal"><div className="modal-title"><div><small className="eyebrow">{selected.id} · INCIDENT DETAIL</small><h2>{selected.title}</h2><p>{selected.customer} · {selected.created}</p></div><button className="close" onClick={()=>setSelected(null)}><X/></button></div>
   <div className="detail"><b>Description</b><p>{selected.description}</p></div><div className="detail-grid"><div><small>PRIORITY</small><b>{selected.priority} / {selected.severity}</b></div><div><small>ASSIGNED TO</small><b>{selected.assignee}</b></div><div><small>RESPONSE TARGET</small><b>{selected.response}</b></div><div><small>CATEGORY</small><b>{selected.category}</b></div></div>
   <label>Update ticket status<select value={selected.status} onChange={e=>update(selected.id,{status:e.target.value as Status})}>{["Open","In Progress","Pending","Resolved","Closed"].map(x=><option>{x}</option>)}</select></label>
   <button className="secondary" onClick={()=>update(selected.id,{escalated:!selected.escalated})}>{selected.escalated?"Remove escalation":"Escalate incident"}</button><small className="disclaimer">Demo only: ticket changes are stored locally. Shared database, authentication and real SLA timers are planned next.</small>
  </div></div>}
 </div>;
}
function Stat({icon,label,value,note,tone}:{icon:React.ReactNode;label:string;value:string;note:string;tone:string}){return <div className="stat"><div><span className={`stat-icon ${tone}`}>{icon}</span><small>{label}</small></div><strong>{value}</strong><p>{note}</p></div>}
