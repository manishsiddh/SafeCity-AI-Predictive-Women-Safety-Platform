import React, {useState, useEffect} from 'react'
import axios from 'axios'
import { useIncidents } from '../context/IncidentContext'
export default function SafetyScore(){
  const {incidents} = useIncidents()
  const [score,setScore] = useState(null)
  const fetchScore = async ()=>{
    try{ const res = await axios.get('/api/safety'); setScore(res.data.score) }catch(e){ let s = 100 - Math.min(incidents.length*10,80); if(s<10) s=10; setScore(s) }}
  useEffect(()=>{ fetchScore() }, [])
  return (<div className='card'><h3>AI Safety Score</h3><div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><div><div className='small'>Estimated safety of current area</div><div style={{fontSize:28,fontWeight:700,color: score>70? '#16a34a': score>40? '#d97706':'#dc2626'}}>{score!==null? score+' / 100' : 'Loading...'}</div></div><div className='small'>Based on nearby reports ({incidents.length})</div></div><div style={{marginTop:8}}><button className='button' onClick={fetchScore}>Refresh Score</button></div></div>)
}
