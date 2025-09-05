import React from 'react'
import { Bar, Line } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js'
ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend)
import { useIncidents } from '../context/IncidentContext'
export default function Dashboard(){
  const {incidents} = useIncidents()
  const cities = {}
  incidents.forEach(i=> cities[i.city] = (cities[i.city]||0)+1)
  const dataBar = { labels: Object.keys(cities), datasets:[{ label:'Incidents', data:Object.values(cities), backgroundColor:'#ff7b5c'}] }
  const days = {};
  incidents.slice(0,20).forEach((it,idx)=>{ const d = new Date(it.time).toLocaleDateString(); days[d] = (days[d]||0) + 1 })
  const line = { labels:Object.keys(days), datasets:[{label:'Reports/day', data:Object.values(days), borderColor:'#f28c6a', fill:false}] }
  return (<div><h2>Admin Dashboard</h2><div className='card' style={{marginTop:8}}><Bar data={dataBar} /></div><div className='card' style={{marginTop:8}}><Line data={line} /></div></div>)
}
