import React, {useState} from 'react'
import axios from 'axios'
import { useIncidents } from '../context/IncidentContext'
export default function SOSPanel(){
  const [log,setLog]=useState([])
  const {volunteers} = useIncidents()
  const send = async(mode)=>{
    const time=new Date().toISOString()
    // call backend
    try{ const res = await axios.post('/api/alerts',{mode,time}); }
    catch(e){}
    // simulate volunteer match: pick nearest (random here)
    let assigned = volunteers && volunteers.length? volunteers[0].name + ' (~2.1 km)': 'No volunteers nearby'
    setLog(prev=>[{mode,time,assigned},...prev])
    alert('SOS sent ('+mode+') — '+assigned)
  }
  return (<div className='card'><h3>SOS Controls</h3><div style={{display:'flex',gap:8}}><button className='sos' onClick={()=>send('Loud')}>Send Loud SOS</button><button className='button' onClick={()=>send('Stealth')}>Send Stealth SOS</button></div><div className='incident-list'>{log.length===0? <div className='small'>No SOS yet</div> : log.map((l,i)=>(<div key={i} className='small'>[{new Date(l.time).toLocaleString()}] {l.mode} — Assigned: {l.assigned}</div>))}</div></div>)
}
