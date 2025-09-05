import React from 'react'
import { useIncidents } from '../context/IncidentContext'
export default function IncidentList(){ const {incidents} = useIncidents(); return (<div className='card' style={{marginTop:12}}><h3>Recent Reports</h3>{incidents.length===0? <div className='small'>No reports yet.</div> : incidents.map(it=>(<div key={it.id} style={{borderBottom:'1px solid #eee',padding:'8px 0'}}><div><b>{it.desc}</b></div><div className='small'>{it.city} — {new Date(it.time).toLocaleString()}</div></div>))}</div>) }
