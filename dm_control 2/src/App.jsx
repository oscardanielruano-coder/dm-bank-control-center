import React, {useMemo, useState} from 'react';
import { createRoot } from 'react-dom/client';
import { Activity, AlertTriangle, Banknote, Bell, CreditCard, Gauge, Lock, QrCode, Search, ShieldCheck, TrendingUp, UserCheck, Users, Wallet } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, BarChart, Bar } from 'recharts';
import './style.css';

const money = new Intl.NumberFormat('es-CO',{style:'currency', currency:'COP', maximumFractionDigits:0});
const tx = [
  {id:'TX-92841', user:'Laura M.', type:'PSE', amount:850000, status:'Aprobada', bank:'Bancolombia', time:'10:42'},
  {id:'TX-92840', user:'Carlos R.', type:'QR', amount:120000, status:'Aprobada', bank:'DM BANK', time:'10:38'},
  {id:'TX-92839', user:'Sofía G.', type:'Transferencia', amount:2300000, status:'Revisión', bank:'Davivienda', time:'10:31'},
  {id:'TX-92838', user:'Andrés P.', type:'Recarga', amount:50000, status:'Aprobada', bank:'Nequi', time:'10:22'},
  {id:'TX-92837', user:'Mónica C.', type:'PSE', amount:420000, status:'Fallida', bank:'Banco de Bogotá', time:'10:10'},
];
const chart = [{d:'Lun',v:78,m:12},{d:'Mar',v:91,m:18},{d:'Mié',v:105,m:25},{d:'Jue',v:132,m:31},{d:'Vie',v:164,m:44},{d:'Sáb',v:140,m:36},{d:'Hoy',v:188,m:52}];
const users = [
  {name:'Laura Martínez', status:'Activa', balance:1320000, risk:'Bajo'},
  {name:'Carlos Ruiz', status:'Activa', balance:980000, risk:'Bajo'},
  {name:'Sofía Gómez', status:'Congelada', balance:4200000, risk:'Alto'},
  {name:'Andrés Pérez', status:'Activa', balance:150000, risk:'Medio'},
];
function Card({children, className=''}){return <div className={'card '+className}>{children}</div>}
function Metric({icon:Icon,label,value,sub}){return <Card><div className="metric"><div className="icon"><Icon size={22}/></div><div><p>{label}</p><h2>{value}</h2><span>{sub}</span></div></div></Card>}
function App(){
 const [section,setSection]=useState('Dashboard');
 const total=useMemo(()=>tx.reduce((s,t)=>s+t.amount,0),[]);
 return <div className="app">
  <aside>
   <div className="brand"><div className="logo">DM</div><div><h1>DM BANK</h1><p>Control Center</p></div></div>
   {['Dashboard','Usuarios','Transacciones','PSE','QR','Monitoreo','Seguridad'].map(x=><button key={x} className={section===x?'active':''} onClick={()=>setSection(x)}>{x}</button>)}
   <div className="domain">admin.dmbankcolombia.com</div>
  </aside>
  <main>
   <header><div><h1>{section}</h1><p>Modo SUPER ADMIN · Monitoreo operativo de billetera digital</p></div><button className="gold"><Bell size={18}/> Alertas</button></header>
   {section==='Dashboard' && <>
    <div className="grid metrics"><Metric icon={Users} label="Usuarios activos" value="1,248" sub="+12% hoy"/><Metric icon={Wallet} label="Dinero movido hoy" value={money.format(total*9)} sub="PSE + QR + transferencias"/><Metric icon={Activity} label="Transacciones" value="3,842" sub="98.7% aprobadas"/><Metric icon={Gauge} label="Velocidad app" value="124 ms" sub="respuesta promedio"/></div>
    <div className="grid two"><Card><h3>Actividad semanal</h3><ResponsiveContainer height={260}><AreaChart data={chart}><XAxis dataKey="d"/><YAxis/><Tooltip/><Area dataKey="v" strokeWidth={3} fillOpacity={0.2}/></AreaChart></ResponsiveContainer></Card><Card><h3>Montos por día</h3><ResponsiveContainer height={260}><BarChart data={chart}><XAxis dataKey="d"/><YAxis/><Tooltip/><Bar dataKey="m" radius={[8,8,0,0]}/></BarChart></ResponsiveContainer></Card></div>
    <TransactionTable />
   </>}
   {section==='Usuarios' && <Card><div className="toolbar"><div className="search"><Search size={18}/> Buscar usuario</div><button className="danger">Congelar cuenta</button></div><table><thead><tr><th>Usuario</th><th>Estado</th><th>Saldo</th><th>Riesgo</th><th>Acción</th></tr></thead><tbody>{users.map(u=><tr><td>{u.name}</td><td><span className={'pill '+u.status}>{u.status}</span></td><td>{money.format(u.balance)}</td><td>{u.risk}</td><td><button>Ver</button></td></tr>)}</tbody></table></Card>}
   {section==='Transacciones' && <TransactionTable />}
   {section==='PSE' && <Card><h3>Control PSE</h3><p>Estado pasarela: estable · Banco más usado: Bancolombia · Fallos últimos 60 min: 3</p><TransactionTable filter="PSE"/></Card>}
   {section==='QR' && <Card><h3>Pagos QR</h3><div className="big"><QrCode size={80}/><div><h2>842 pagos QR hoy</h2><p>Monitoreo de pagos QR, confirmaciones y referencias.</p></div></div></Card>}
   {section==='Monitoreo' && <div className="grid metrics"><Metric icon={ShieldCheck} label="Sistema" value="Operativo" sub="Sin caída"/><Metric icon={AlertTriangle} label="Errores" value="7" sub="última hora"/><Metric icon={TrendingUp} label="Uptime" value="99.98%" sub="últimos 7 días"/><Metric icon={CreditCard} label="PSE" value="Activo" sub="conectividad OK"/></div>}
   {section==='Seguridad' && <Card><h3>Seguridad</h3><ul><li><Lock/> Auto cierre de sesión a los 5 minutos.</li><li><ShieldCheck/> Face ID / biometría habilitada.</li><li><UserCheck/> Rol actual: SUPER ADMIN.</li><li><AlertTriangle/> Alertas por montos altos y actividad sospechosa.</li></ul></Card>}
  </main>
 </div>
}
function TransactionTable({filter}){ const rows=filter?tx.filter(t=>t.type===filter):tx; return <Card><h3>Transacciones recientes</h3><table><thead><tr><th>ID</th><th>Usuario</th><th>Tipo</th><th>Banco</th><th>Monto</th><th>Estado</th><th>Hora</th></tr></thead><tbody>{rows.map(t=><tr><td>{t.id}</td><td>{t.user}</td><td>{t.type}</td><td>{t.bank}</td><td>{money.format(t.amount)}</td><td><span className={'pill '+t.status}>{t.status}</span></td><td>{t.time}</td></tr>)}</tbody></table></Card> }

createRoot(document.getElementById('root')).render(<App/>);
