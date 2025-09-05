import React, {useState} from 'react'
import { useIncidents } from '../context/IncidentContext'
import axios from 'axios'
export default function Volunteers(){
  const {volunteers, addVolunteer, removeVolunteer} = useIncidents()
  const [name,setName]=useState('')
  const register = async()=>{
    if(!name) return alert('Enter name')
    const v = {name, lat:28.614+Math.random()*0.02, lng:77.21+Math.random()*0.02}
    try{ await axios.post('/api/volunteers', v) }catch(e){}
    addVolunteer(v); setName(''); alert('Volunteer registered (demo)')
  }
  return (<div className='card' style={{marginTop:12}}><h3>Volunteer Network</h3><input value={name} onChange={e=>setName(e.target.value)} placeholder='Your name to register' className='small' style={{width:'100%',padding:8}} /><div style={{marginTop:8}}><button className='button' onClick={register}>Register as Volunteer</button></div>{volunteers.length>0 && (<div style={{marginTop:8}}><div className='small'>Active volunteers:</div>{volunteers.map(v=>(<div key={v.id} className='volunteer'><b>{v.name}</b> — approx ({(v.lat||0).toFixed(3)},{(v.lng||0).toFixed(3)}) <button style={{float:'right'}} onClick={()=>removeVolunteer(v.id)}>Remove</button></div>))}</div>)}</div>)
}
