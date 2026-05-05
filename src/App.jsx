import { useState } from 'react';
import {
  LayoutDashboard, Building2, Users, UserCheck, FileText,
  CreditCard, Wrench, Plus, Pencil, Trash2, X, Search
} from 'lucide-react';

const SIDEBAR_BG = '#1e3a5f';
const ACCENT     = '#0ea5e9';
const MAIN_BG    = '#f1f5f9';

const seedOwners = [
  { id:1, firstName:'Mehmet', lastName:'Yilmaz', email:'mehmet.yilmaz@email.com', phone:'+90 532 111 2233', iban:'TR330006100519786457841326' },
  { id:2, firstName:'Ayse',   lastName:'Kaya',   email:'ayse.kaya@email.com',     phone:'+90 541 222 3344', iban:'TR610006101234567890123456' },
  { id:3, firstName:'Ali',    lastName:'Demir',  email:'ali.demir@email.com',      phone:'+90 505 333 4455', iban:'TR920006109876543210987654' },
];
const seedProperties = [
  { id:1, address:'Cankaya, Ankara', type:'Apartment', rentPrice:8500,  status:'Rented',            ownerId:1 },
  { id:2, address:'Kizilay, Ankara', type:'Office',    rentPrice:12000, status:'Rented',             ownerId:2 },
  { id:3, address:'Ulus, Ankara',    type:'Shop',      rentPrice:6000,  status:'Available',          ownerId:3 },
];
const seedTenants = [
  { id:1, firstName:'Fatma',  lastName:'Sahin',  email:'fatma.sahin@email.com',  phone:'+90 532 444 5566' },
  { id:2, firstName:'Burak',  lastName:'Arslan', email:'burak.arslan@email.com', phone:'+90 541 555 6677' },
  { id:3, firstName:'Zeynep', lastName:'Celik',  email:'zeynep.celik@email.com', phone:'+90 505 666 7788' },
];
const seedLeases = [
  { id:1, startDate:'2025-01-01', endDate:'2026-01-01', duration:12, rentAmount:8500,  propertyId:1, tenantId:1 },
  { id:2, startDate:'2025-03-01', endDate:'2026-03-01', duration:12, rentAmount:12000, propertyId:2, tenantId:2 },
  { id:3, startDate:'2025-06-01', endDate:'2026-06-01', duration:12, rentAmount:6000,  propertyId:3, tenantId:3 },
];
const seedPayments = [
  { id:1, paymentDate:'2025-02-01', amount:8500,  paymentStatus:'Paid',    tenantId:1, leaseId:1 },
  { id:2, paymentDate:'2025-04-01', amount:12000, paymentStatus:'Paid',    tenantId:2, leaseId:2 },
  { id:3, paymentDate:'2025-07-01', amount:6000,  paymentStatus:'Pending', tenantId:3, leaseId:3 },
];
const seedMaintenance = [
  { id:1, description:'Water leak in bathroom ceiling',    requestDate:'2025-03-15', status:'Resolved',    propertyId:1, tenantId:1 },
  { id:2, description:'Air conditioning unit broken',      requestDate:'2025-04-20', status:'In Progress', propertyId:2, tenantId:2 },
  { id:3, description:'Front door lock needs replacement', requestDate:'2025-05-01', status:'Open',        propertyId:1, tenantId:1 },
];

const nextId = arr => arr.length ? Math.max(...arr.map(r => r.id)) + 1 : 1;

function StatusBadge({ label, color }) {
  return (
    <span style={{
      background:`${color}22`, color, border:`1px solid ${color}55`,
      borderRadius:999, padding:'2px 10px', fontSize:12, fontWeight:600,
    }}>{label}</span>
  );
}
const propBadge = s => s==='Available' ? <StatusBadge label={s} color="#16a34a"/> : s==='Rented' ? <StatusBadge label={s} color={ACCENT}/> : <StatusBadge label={s} color="#ea580c"/>;
const payBadge  = s => s==='Paid' ? <StatusBadge label={s} color="#16a34a"/> : s==='Pending' ? <StatusBadge label={s} color="#ca8a04"/> : <StatusBadge label={s} color="#dc2626"/>;
const mntBadge  = s => s==='Resolved' ? <StatusBadge label={s} color="#16a34a"/> : s==='In Progress' ? <StatusBadge label={s} color={ACCENT}/> : <StatusBadge label={s} color="#ea580c"/>;

function Modal({ title, onClose, children }) {
  return (
    <div style={{ position:'fixed',inset:0,background:'rgba(0,0,0,0.45)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:1000 }}>
      <div style={{ background:'#fff',borderRadius:12,padding:28,minWidth:420,maxWidth:520,width:'90vw',maxHeight:'85vh',overflowY:'auto',boxShadow:'0 20px 60px rgba(0,0,0,0.25)' }}>
        <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20 }}>
          <h3 style={{ fontWeight:700,fontSize:18,color:'#1e293b' }}>{title}</h3>
          <button onClick={onClose} style={{ background:'none',border:'none',cursor:'pointer',color:'#64748b' }}><X size={20}/></button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div style={{ marginBottom:14 }}>
      <label style={{ display:'block',fontSize:13,fontWeight:600,color:'#475569',marginBottom:4 }}>{label}</label>
      {children}
    </div>
  );
}

const iStyle = { width:'100%',padding:'8px 12px',border:'1px solid #cbd5e1',borderRadius:6,fontSize:14,outline:'none',fontFamily:'inherit' };

function Inp({ value, onChange, type='text', placeholder='' }) {
  return <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} style={iStyle}/>;
}
function Sel({ value, onChange, options }) {
  return (
    <select value={value} onChange={e=>onChange(e.target.value)} style={iStyle}>
      <option value="">— select —</option>
      {options.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );
}

function SaveBtn({ onClick }) {
  return (
    <div style={{ display:'flex',justifyContent:'flex-end',marginTop:18 }}>
      <button onClick={onClick} style={{ background:ACCENT,color:'#fff',border:'none',borderRadius:6,padding:'8px 20px',fontWeight:600,cursor:'pointer' }}>Save</button>
    </div>
  );
}

function ConfirmDel({ name, onOk, onCancel }) {
  return (
    <Modal title="Confirm Delete" onClose={onCancel}>
      <p style={{ color:'#475569',marginBottom:20 }}>Delete <strong>{name}</strong>?</p>
      <div style={{ display:'flex',justifyContent:'flex-end',gap:8 }}>
        <button onClick={onCancel} style={{ background:'#f1f5f9',border:'1px solid #cbd5e1',borderRadius:6,padding:'8px 16px',cursor:'pointer' }}>Cancel</button>
        <button onClick={onOk}     style={{ background:'#dc2626',color:'#fff',border:'none',borderRadius:6,padding:'8px 16px',fontWeight:600,cursor:'pointer' }}>Delete</button>
      </div>
    </Modal>
  );
}

function SearchBar({ value, onChange }) {
  return (
    <div style={{ display:'flex',alignItems:'center',gap:8,background:'#fff',border:'1px solid #cbd5e1',borderRadius:8,padding:'6px 12px',maxWidth:280 }}>
      <Search size={16} color="#94a3b8"/>
      <input value={value} onChange={e=>onChange(e.target.value)} placeholder="Search…" style={{ border:'none',outline:'none',fontSize:14,flex:1 }}/>
    </div>
  );
}

const TH = ({c}) => <th style={{ textAlign:'left',padding:'10px 16px',fontSize:12,fontWeight:700,color:'#64748b',textTransform:'uppercase',background:'#f8fafc',borderBottom:'1px solid #e2e8f0' }}>{c}</th>;
const TD = ({children}) => <td style={{ padding:'10px 16px',fontSize:14,color:'#334155',borderBottom:'1px solid #f1f5f9' }}>{children}</td>;

function DataTable({ cols, rows }) {
  return (
    <div style={{ overflowX:'auto',borderRadius:10,border:'1px solid #e2e8f0',background:'#fff' }}>
      <table style={{ width:'100%',borderCollapse:'collapse' }}>
        <thead><tr>{cols.map(c=><TH key={c} c={c}/>)}</tr></thead>
        <tbody>{rows}</tbody>
      </table>
    </div>
  );
}

function ActBtn({ icon, color, onClick }) {
  return <button onClick={onClick} style={{ background:`${color}15`,border:`1px solid ${color}33`,color,borderRadius:6,padding:'4px 8px',cursor:'pointer',marginRight:4 }}>{icon}</button>;
}

function PageHdr({ title, onAdd }) {
  return (
    <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20 }}>
      <h2 style={{ fontWeight:700,fontSize:20,color:'#1e293b' }}>{title}</h2>
      <button onClick={onAdd} style={{ display:'flex',alignItems:'center',gap:6,background:ACCENT,color:'#fff',border:'none',borderRadius:8,padding:'8px 16px',fontWeight:600,cursor:'pointer' }}>
        <Plus size={16}/> Add New
      </button>
    </div>
  );
}

// ── DASHBOARD ──────────────────────────────────────────────────────────────────
function Dashboard({ owners, properties, tenants, leases, payments }) {
  const stats = [
    { label:'Total Properties', value:properties.length,                                      color:'#0ea5e9' },
    { label:'Total Tenants',    value:tenants.length,                                          color:'#8b5cf6' },
    { label:'Active Leases',    value:leases.filter(l=>new Date(l.endDate)>=new Date()).length, color:'#16a34a' },
    { label:'Pending Payments', value:payments.filter(p=>p.paymentStatus==='Pending').length,  color:'#ca8a04' },
  ];
  return (
    <div>
      <h2 style={{ fontWeight:700,fontSize:20,color:'#1e293b',marginBottom:20 }}>Dashboard</h2>
      <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:16,marginBottom:28 }}>
        {stats.map(s=>(
          <div key={s.label} style={{ background:'#fff',borderRadius:10,padding:20,border:'1px solid #e2e8f0',borderLeft:`4px solid ${s.color}` }}>
            <div style={{ fontSize:32,fontWeight:800,color:s.color }}>{s.value}</div>
            <div style={{ fontSize:14,color:'#64748b',marginTop:4 }}>{s.label}</div>
          </div>
        ))}
      </div>
      <h3 style={{ fontWeight:700,fontSize:16,color:'#1e293b',marginBottom:12 }}>Recent Leases</h3>
      <DataTable
        cols={['Lease ID','Tenant','Property','Rent','Start','End']}
        rows={leases.slice(0,5).map(l=>{
          const t=tenants.find(x=>x.id===l.tenantId);
          const p=properties.find(x=>x.id===l.propertyId);
          return <tr key={l.id}><TD>#{l.id}</TD><TD>{t?`${t.firstName} ${t.lastName}`:'—'}</TD><TD>{p?p.address:'—'}</TD><TD>₺{l.rentAmount.toLocaleString()}</TD><TD>{l.startDate}</TD><TD>{l.endDate}</TD></tr>;
        })}
      />
    </div>
  );
}

// ── OWNERS ────────────────────────────────────────────────────────────────────
function OwnersPage({ owners, setOwners }) {
  const [q,setQ]=useState(''); const [modal,setModal]=useState(null); const [form,setForm]=useState({});
  const f=v=>setForm(p=>({...p,...v}));
  const openAdd=()=>{ setForm({firstName:'',lastName:'',email:'',phone:'',iban:''}); setModal({mode:'add'}); };
  const openEdit=r=>{ setForm({...r}); setModal({mode:'edit',id:r.id}); };
  const openDel=r=>setModal({mode:'delete',data:r});
  const save=()=>{
    if(modal.mode==='add') setOwners(p=>[...p,{...form,id:nextId(p)}]);
    else setOwners(p=>p.map(o=>o.id===modal.id?{...form,id:modal.id}:o));
    setModal(null);
  };
  const rows=owners.filter(o=>`${o.firstName} ${o.lastName} ${o.email}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <PageHdr title="Owners" onAdd={openAdd}/>
      <div style={{marginBottom:16}}><SearchBar value={q} onChange={setQ}/></div>
      <DataTable cols={['ID','Name','Email','Phone','IBAN','Actions']} rows={rows.map(o=>(
        <tr key={o.id}>
          <TD>#{o.id}</TD><TD>{o.firstName} {o.lastName}</TD><TD>{o.email}</TD><TD>{o.phone}</TD>
          <TD><span style={{fontFamily:'monospace',fontSize:12}}>{o.iban}</span></TD>
          <TD><ActBtn icon={<Pencil size={14}/>} color={ACCENT} onClick={()=>openEdit(o)}/><ActBtn icon={<Trash2 size={14}/>} color="#dc2626" onClick={()=>openDel(o)}/></TD>
        </tr>
      ))}/>
      {modal?.mode==='delete'&&<ConfirmDel name={`${modal.data.firstName} ${modal.data.lastName}`} onOk={()=>{setOwners(p=>p.filter(o=>o.id!==modal.data.id));setModal(null);}} onCancel={()=>setModal(null)}/>}
      {(modal?.mode==='add'||modal?.mode==='edit')&&(
        <Modal title={modal.mode==='add'?'Add Owner':'Edit Owner'} onClose={()=>setModal(null)}>
          <Field label="First Name"><Inp value={form.firstName} onChange={v=>f({firstName:v})}/></Field>
          <Field label="Last Name"><Inp  value={form.lastName}  onChange={v=>f({lastName:v})}/></Field>
          <Field label="Email"><Inp      value={form.email}     onChange={v=>f({email:v})}/></Field>
          <Field label="Phone"><Inp      value={form.phone}     onChange={v=>f({phone:v})}/></Field>
          <Field label="IBAN"><Inp       value={form.iban}      onChange={v=>f({iban:v})}/></Field>
          <SaveBtn onClick={save}/>
        </Modal>
      )}
    </div>
  );
}

// ── PROPERTIES ────────────────────────────────────────────────────────────────
function PropertiesPage({ properties, setProperties, owners }) {
  const [q,setQ]=useState(''); const [modal,setModal]=useState(null); const [form,setForm]=useState({});
  const f=v=>setForm(p=>({...p,...v}));
  const openAdd=()=>{ setForm({address:'',type:'Apartment',rentPrice:'',status:'Available',ownerId:''}); setModal({mode:'add'}); };
  const openEdit=r=>{ setForm({...r,rentPrice:String(r.rentPrice),ownerId:String(r.ownerId)}); setModal({mode:'edit',id:r.id}); };
  const openDel=r=>setModal({mode:'delete',data:r});
  const save=()=>{
    const rec={...form,rentPrice:parseFloat(form.rentPrice),ownerId:parseInt(form.ownerId)};
    if(modal.mode==='add') setProperties(p=>[...p,{...rec,id:nextId(p)}]);
    else setProperties(p=>p.map(x=>x.id===modal.id?{...rec,id:modal.id}:x));
    setModal(null);
  };
  const rows=properties.filter(p=>`${p.address} ${p.type} ${p.status}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <PageHdr title="Properties" onAdd={openAdd}/>
      <div style={{marginBottom:16}}><SearchBar value={q} onChange={setQ}/></div>
      <DataTable cols={['ID','Address','Type','Rent','Status','Owner','Actions']} rows={rows.map(p=>{
        const o=owners.find(x=>x.id===p.ownerId);
        return <tr key={p.id}><TD>#{p.id}</TD><TD>{p.address}</TD><TD>{p.type}</TD><TD>₺{p.rentPrice.toLocaleString()}</TD><TD>{propBadge(p.status)}</TD><TD>{o?`${o.firstName} ${o.lastName}`:'—'}</TD><TD><ActBtn icon={<Pencil size={14}/>} color={ACCENT} onClick={()=>openEdit(p)}/><ActBtn icon={<Trash2 size={14}/>} color="#dc2626" onClick={()=>openDel(p)}/></TD></tr>;
      })}/>
      {modal?.mode==='delete'&&<ConfirmDel name={modal.data.address} onOk={()=>{setProperties(p=>p.filter(x=>x.id!==modal.data.id));setModal(null);}} onCancel={()=>setModal(null)}/>}
      {(modal?.mode==='add'||modal?.mode==='edit')&&(
        <Modal title={modal.mode==='add'?'Add Property':'Edit Property'} onClose={()=>setModal(null)}>
          <Field label="Address"><Inp value={form.address} onChange={v=>f({address:v})}/></Field>
          <Field label="Type"><Sel value={form.type} onChange={v=>f({type:v})} options={['Apartment','Office','Shop'].map(t=>({value:t,label:t}))}/></Field>
          <Field label="Rent Price (₺)"><Inp type="number" value={form.rentPrice} onChange={v=>f({rentPrice:v})}/></Field>
          <Field label="Status"><Sel value={form.status} onChange={v=>f({status:v})} options={['Available','Rented','Under Maintenance'].map(s=>({value:s,label:s}))}/></Field>
          <Field label="Owner"><Sel value={String(form.ownerId)} onChange={v=>f({ownerId:v})} options={owners.map(o=>({value:String(o.id),label:`${o.firstName} ${o.lastName}`}))}/></Field>
          <SaveBtn onClick={save}/>
        </Modal>
      )}
    </div>
  );
}

// ── TENANTS ───────────────────────────────────────────────────────────────────
function TenantsPage({ tenants, setTenants }) {
  const [q,setQ]=useState(''); const [modal,setModal]=useState(null); const [form,setForm]=useState({});
  const f=v=>setForm(p=>({...p,...v}));
  const openAdd=()=>{ setForm({firstName:'',lastName:'',email:'',phone:''}); setModal({mode:'add'}); };
  const openEdit=r=>{ setForm({...r}); setModal({mode:'edit',id:r.id}); };
  const openDel=r=>setModal({mode:'delete',data:r});
  const save=()=>{
    if(modal.mode==='add') setTenants(p=>[...p,{...form,id:nextId(p)}]);
    else setTenants(p=>p.map(t=>t.id===modal.id?{...form,id:modal.id}:t));
    setModal(null);
  };
  const rows=tenants.filter(t=>`${t.firstName} ${t.lastName} ${t.email}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <PageHdr title="Tenants" onAdd={openAdd}/>
      <div style={{marginBottom:16}}><SearchBar value={q} onChange={setQ}/></div>
      <DataTable cols={['ID','Name','Email','Phone','Actions']} rows={rows.map(t=>(
        <tr key={t.id}><TD>#{t.id}</TD><TD>{t.firstName} {t.lastName}</TD><TD>{t.email}</TD><TD>{t.phone}</TD>
        <TD><ActBtn icon={<Pencil size={14}/>} color={ACCENT} onClick={()=>openEdit(t)}/><ActBtn icon={<Trash2 size={14}/>} color="#dc2626" onClick={()=>openDel(t)}/></TD></tr>
      ))}/>
      {modal?.mode==='delete'&&<ConfirmDel name={`${modal.data.firstName} ${modal.data.lastName}`} onOk={()=>{setTenants(p=>p.filter(t=>t.id!==modal.data.id));setModal(null);}} onCancel={()=>setModal(null)}/>}
      {(modal?.mode==='add'||modal?.mode==='edit')&&(
        <Modal title={modal.mode==='add'?'Add Tenant':'Edit Tenant'} onClose={()=>setModal(null)}>
          <Field label="First Name"><Inp value={form.firstName} onChange={v=>f({firstName:v})}/></Field>
          <Field label="Last Name"><Inp  value={form.lastName}  onChange={v=>f({lastName:v})}/></Field>
          <Field label="Email"><Inp      value={form.email}     onChange={v=>f({email:v})}/></Field>
          <Field label="Phone"><Inp      value={form.phone}     onChange={v=>f({phone:v})}/></Field>
          <SaveBtn onClick={save}/>
        </Modal>
      )}
    </div>
  );
}

// ── LEASES ────────────────────────────────────────────────────────────────────
function LeasesPage({ leases, setLeases, tenants, properties }) {
  const [q,setQ]=useState(''); const [modal,setModal]=useState(null); const [form,setForm]=useState({});
  const f=v=>setForm(p=>({...p,...v}));
  const blank={startDate:'',endDate:'',duration:'',rentAmount:'',propertyId:'',tenantId:''};
  const openAdd=()=>{ setForm(blank); setModal({mode:'add'}); };
  const openEdit=r=>{ setForm({...r,duration:String(r.duration),rentAmount:String(r.rentAmount),propertyId:String(r.propertyId),tenantId:String(r.tenantId)}); setModal({mode:'edit',id:r.id}); };
  const openDel=r=>setModal({mode:'delete',data:r});
  const save=()=>{
    const rec={...form,duration:parseInt(form.duration),rentAmount:parseFloat(form.rentAmount),propertyId:parseInt(form.propertyId),tenantId:parseInt(form.tenantId)};
    if(modal.mode==='add') setLeases(p=>[...p,{...rec,id:nextId(p)}]);
    else setLeases(p=>p.map(l=>l.id===modal.id?{...rec,id:modal.id}:l));
    setModal(null);
  };
  const rows=leases.filter(l=>{
    const t=tenants.find(x=>x.id===l.tenantId); const p=properties.find(x=>x.id===l.propertyId);
    return `${t?.firstName} ${t?.lastName} ${p?.address}`.toLowerCase().includes(q.toLowerCase());
  });
  return (
    <div>
      <PageHdr title="Leases" onAdd={openAdd}/>
      <div style={{marginBottom:16}}><SearchBar value={q} onChange={setQ}/></div>
      <DataTable cols={['ID','Tenant','Property','Rent','Duration','Start','End','Actions']} rows={rows.map(l=>{
        const t=tenants.find(x=>x.id===l.tenantId); const p=properties.find(x=>x.id===l.propertyId);
        return <tr key={l.id}><TD>#{l.id}</TD><TD>{t?`${t.firstName} ${t.lastName}`:'—'}</TD><TD>{p?p.address:'—'}</TD><TD>₺{l.rentAmount.toLocaleString()}</TD><TD>{l.duration}mo</TD><TD>{l.startDate}</TD><TD>{l.endDate}</TD><TD><ActBtn icon={<Pencil size={14}/>} color={ACCENT} onClick={()=>openEdit(l)}/><ActBtn icon={<Trash2 size={14}/>} color="#dc2626" onClick={()=>openDel(l)}/></TD></tr>;
      })}/>
      {modal?.mode==='delete'&&<ConfirmDel name={`Lease #${modal.data.id}`} onOk={()=>{setLeases(p=>p.filter(l=>l.id!==modal.data.id));setModal(null);}} onCancel={()=>setModal(null)}/>}
      {(modal?.mode==='add'||modal?.mode==='edit')&&(
        <Modal title={modal.mode==='add'?'Add Lease':'Edit Lease'} onClose={()=>setModal(null)}>
          <Field label="Tenant"><Sel value={String(form.tenantId)} onChange={v=>f({tenantId:v})} options={tenants.map(t=>({value:String(t.id),label:`${t.firstName} ${t.lastName}`}))}/></Field>
          <Field label="Property"><Sel value={String(form.propertyId)} onChange={v=>f({propertyId:v})} options={properties.map(p=>({value:String(p.id),label:p.address}))}/></Field>
          <Field label="Start Date"><Inp type="date" value={form.startDate} onChange={v=>f({startDate:v})}/></Field>
          <Field label="End Date"><Inp   type="date" value={form.endDate}   onChange={v=>f({endDate:v})}/></Field>
          <Field label="Duration (months)"><Inp type="number" value={form.duration}   onChange={v=>f({duration:v})}/></Field>
          <Field label="Rent Amount (₺)"><Inp   type="number" value={form.rentAmount} onChange={v=>f({rentAmount:v})}/></Field>
          <SaveBtn onClick={save}/>
        </Modal>
      )}
    </div>
  );
}

// ── PAYMENTS ──────────────────────────────────────────────────────────────────
function PaymentsPage({ payments, setPayments, tenants, leases }) {
  const [q,setQ]=useState(''); const [modal,setModal]=useState(null); const [form,setForm]=useState({});
  const f=v=>setForm(p=>({...p,...v}));
  const blank={paymentDate:'',amount:'',paymentStatus:'Paid',tenantId:'',leaseId:''};
  const openAdd=()=>{ setForm(blank); setModal({mode:'add'}); };
  const openEdit=r=>{ setForm({...r,amount:String(r.amount),tenantId:String(r.tenantId),leaseId:String(r.leaseId)}); setModal({mode:'edit',id:r.id}); };
  const openDel=r=>setModal({mode:'delete',data:r});
  const save=()=>{
    const rec={...form,amount:parseFloat(form.amount),tenantId:parseInt(form.tenantId),leaseId:parseInt(form.leaseId)};
    if(modal.mode==='add') setPayments(p=>[...p,{...rec,id:nextId(p)}]);
    else setPayments(p=>p.map(x=>x.id===modal.id?{...rec,id:modal.id}:x));
    setModal(null);
  };
  const rows=payments.filter(p=>{
    const t=tenants.find(x=>x.id===p.tenantId);
    return `${t?.firstName} ${t?.lastName} ${p.paymentStatus}`.toLowerCase().includes(q.toLowerCase());
  });
  return (
    <div>
      <PageHdr title="Payments" onAdd={openAdd}/>
      <div style={{marginBottom:16}}><SearchBar value={q} onChange={setQ}/></div>
      <DataTable cols={['ID','Tenant','Lease','Date','Amount','Status','Actions']} rows={rows.map(p=>{
        const t=tenants.find(x=>x.id===p.tenantId);
        return <tr key={p.id}><TD>#{p.id}</TD><TD>{t?`${t.firstName} ${t.lastName}`:'—'}</TD><TD>Lease #{p.leaseId}</TD><TD>{p.paymentDate}</TD><TD>₺{p.amount.toLocaleString()}</TD><TD>{payBadge(p.paymentStatus)}</TD><TD><ActBtn icon={<Pencil size={14}/>} color={ACCENT} onClick={()=>openEdit(p)}/><ActBtn icon={<Trash2 size={14}/>} color="#dc2626" onClick={()=>openDel(p)}/></TD></tr>;
      })}/>
      {modal?.mode==='delete'&&<ConfirmDel name={`Payment #${modal.data.id}`} onOk={()=>{setPayments(p=>p.filter(x=>x.id!==modal.data.id));setModal(null);}} onCancel={()=>setModal(null)}/>}
      {(modal?.mode==='add'||modal?.mode==='edit')&&(
        <Modal title={modal.mode==='add'?'Add Payment':'Edit Payment'} onClose={()=>setModal(null)}>
          <Field label="Tenant"><Sel value={String(form.tenantId)} onChange={v=>f({tenantId:v})} options={tenants.map(t=>({value:String(t.id),label:`${t.firstName} ${t.lastName}`}))}/></Field>
          <Field label="Lease"><Sel value={String(form.leaseId)} onChange={v=>f({leaseId:v})} options={leases.map(l=>({value:String(l.id),label:`Lease #${l.id}`}))}/></Field>
          <Field label="Payment Date"><Inp type="date" value={form.paymentDate} onChange={v=>f({paymentDate:v})}/></Field>
          <Field label="Amount (₺)"><Inp   type="number" value={form.amount}   onChange={v=>f({amount:v})}/></Field>
          <Field label="Status"><Sel value={form.paymentStatus} onChange={v=>f({paymentStatus:v})} options={['Paid','Pending','Overdue'].map(s=>({value:s,label:s}))}/></Field>
          <SaveBtn onClick={save}/>
        </Modal>
      )}
    </div>
  );
}

// ── MAINTENANCE ───────────────────────────────────────────────────────────────
function MaintenancePage({ maintenance, setMaintenance, properties, tenants }) {
  const [q,setQ]=useState(''); const [modal,setModal]=useState(null); const [form,setForm]=useState({});
  const f=v=>setForm(p=>({...p,...v}));
  const blank={description:'',requestDate:'',status:'Open',propertyId:'',tenantId:''};
  const openAdd=()=>{ setForm(blank); setModal({mode:'add'}); };
  const openEdit=r=>{ setForm({...r,propertyId:String(r.propertyId),tenantId:String(r.tenantId)}); setModal({mode:'edit',id:r.id}); };
  const openDel=r=>setModal({mode:'delete',data:r});
  const save=()=>{
    const rec={...form,propertyId:parseInt(form.propertyId),tenantId:parseInt(form.tenantId)};
    if(modal.mode==='add') setMaintenance(p=>[...p,{...rec,id:nextId(p)}]);
    else setMaintenance(p=>p.map(m=>m.id===modal.id?{...rec,id:modal.id}:m));
    setModal(null);
  };
  const rows=maintenance.filter(m=>`${m.description} ${m.status}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <PageHdr title="Maintenance Requests" onAdd={openAdd}/>
      <div style={{marginBottom:16}}><SearchBar value={q} onChange={setQ}/></div>
      <DataTable cols={['ID','Description','Property','Tenant','Date','Status','Actions']} rows={rows.map(m=>{
        const p=properties.find(x=>x.id===m.propertyId); const t=tenants.find(x=>x.id===m.tenantId);
        return <tr key={m.id}><TD>#{m.id}</TD><TD>{m.description}</TD><TD>{p?p.address:'—'}</TD><TD>{t?`${t.firstName} ${t.lastName}`:'—'}</TD><TD>{m.requestDate}</TD><TD>{mntBadge(m.status)}</TD><TD><ActBtn icon={<Pencil size={14}/>} color={ACCENT} onClick={()=>openEdit(m)}/><ActBtn icon={<Trash2 size={14}/>} color="#dc2626" onClick={()=>openDel(m)}/></TD></tr>;
      })}/>
      {modal?.mode==='delete'&&<ConfirmDel name={`Request #${modal.data.id}`} onOk={()=>{setMaintenance(p=>p.filter(x=>x.id!==modal.data.id));setModal(null);}} onCancel={()=>setModal(null)}/>}
      {(modal?.mode==='add'||modal?.mode==='edit')&&(
        <Modal title={modal.mode==='add'?'Add Request':'Edit Request'} onClose={()=>setModal(null)}>
          <Field label="Description">
            <textarea value={form.description} onChange={e=>f({description:e.target.value})} style={{...iStyle,resize:'vertical',minHeight:72}}/>
          </Field>
          <Field label="Property"><Sel value={String(form.propertyId)} onChange={v=>f({propertyId:v})} options={properties.map(p=>({value:String(p.id),label:p.address}))}/></Field>
          <Field label="Tenant"><Sel value={String(form.tenantId)} onChange={v=>f({tenantId:v})} options={tenants.map(t=>({value:String(t.id),label:`${t.firstName} ${t.lastName}`}))}/></Field>
          <Field label="Request Date"><Inp type="date" value={form.requestDate} onChange={v=>f({requestDate:v})}/></Field>
          <Field label="Status"><Sel value={form.status} onChange={v=>f({status:v})} options={['Open','In Progress','Resolved'].map(s=>({value:s,label:s}))}/></Field>
          <SaveBtn onClick={save}/>
        </Modal>
      )}
    </div>
  );
}

// ── NAV ───────────────────────────────────────────────────────────────────────
const NAV = [
  { id:'dashboard',   label:'Dashboard',   icon:LayoutDashboard },
  { id:'properties',  label:'Properties',  icon:Building2       },
  { id:'tenants',     label:'Tenants',     icon:Users           },
  { id:'owners',      label:'Owners',      icon:UserCheck       },
  { id:'leases',      label:'Leases',      icon:FileText        },
  { id:'payments',    label:'Payments',    icon:CreditCard      },
  { id:'maintenance', label:'Maintenance', icon:Wrench          },
];

// ── ROOT ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage]               = useState('dashboard');
  const [owners, setOwners]           = useState(seedOwners);
  const [properties, setProperties]   = useState(seedProperties);
  const [tenants, setTenants]         = useState(seedTenants);
  const [leases, setLeases]           = useState(seedLeases);
  const [payments, setPayments]       = useState(seedPayments);
  const [maintenance, setMaintenance] = useState(seedMaintenance);

  return (
    <div style={{ display:'flex', minHeight:'100vh', fontFamily:'system-ui,-apple-system,sans-serif' }}>
      {/* Sidebar */}
      <aside style={{ width:220, minWidth:220, background:SIDEBAR_BG, color:'#fff', display:'flex', flexDirection:'column', position:'fixed', height:'100vh', left:0, top:0, zIndex:50 }}>
        <div style={{ padding:'28px 20px 20px' }}>
          <div style={{ fontSize:22, fontWeight:800, letterSpacing:'-0.5px' }}>PropManage</div>
          <div style={{ fontSize:12, color:'#93c5fd', marginTop:2 }}>Real Estate DB</div>
        </div>
        <nav style={{ flex:1, padding:'0 10px' }}>
          {NAV.map(item=>{
            const Icon=item.icon; const active=page===item.id;
            return (
              <button key={item.id} onClick={()=>setPage(item.id)} style={{
                display:'flex', alignItems:'center', gap:10, width:'100%',
                padding:'10px 12px', borderRadius:8, marginBottom:2,
                background: active ? ACCENT : 'transparent',
                color: active ? '#fff' : '#93c5fd',
                border:'none', cursor:'pointer', fontSize:14, fontWeight: active ? 600 : 400,
              }}>
                <Icon size={16}/> {item.label}
              </button>
            );
          })}
        </nav>
        <div style={{ padding:'16px 16px 20px', fontSize:10, color:'#60a5fa', lineHeight:1.6 }}>
          CMPE341 Database Project<br/>Atılım University 2025–2026
        </div>
      </aside>

      {/* Main content */}
      <main style={{ marginLeft:220, flex:1, background:MAIN_BG, minHeight:'100vh' }}>
        <div style={{ padding:'28px 32px', maxWidth:1200 }}>
          {page==='dashboard'   && <Dashboard owners={owners} properties={properties} tenants={tenants} leases={leases} payments={payments}/>}
          {page==='properties'  && <PropertiesPage  properties={properties}  setProperties={setProperties}  owners={owners}/>}
          {page==='tenants'     && <TenantsPage     tenants={tenants}         setTenants={setTenants}/>}
          {page==='owners'      && <OwnersPage      owners={owners}           setOwners={setOwners}/>}
          {page==='leases'      && <LeasesPage      leases={leases}           setLeases={setLeases}          tenants={tenants}  properties={properties}/>}
          {page==='payments'    && <PaymentsPage    payments={payments}        setPayments={setPayments}      tenants={tenants}  leases={leases}/>}
          {page==='maintenance' && <MaintenancePage maintenance={maintenance}  setMaintenance={setMaintenance} properties={properties} tenants={tenants}/>}
        </div>
      </main>
    </div>
  );
}
