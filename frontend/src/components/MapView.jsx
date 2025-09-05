import React, { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet'
import L from 'leaflet'
import { useIncidents } from '../context/IncidentContext'
import MapClickLayer from './MapClickLayer'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({ iconRetinaUrl:'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png', iconUrl:'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png', shadowUrl:'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png' })
export default function MapView(){ const {incidents, addIncident, volunteers} = useIncidents(); const [pos,setPos] = useState({lat:28.6139,lng:77.2090}); useEffect(()=>{ if(navigator.geolocation){ navigator.geolocation.getCurrentPosition(p=> setPos({lat:p.coords.latitude,lng:p.coords.longitude}), ()=>{}) } },[])
  const handleMapClick = (e)=>{ const lat=e.latlng.lat, lng=e.latlng.lng; const city = prompt('City (for demo):','Delhi'); const desc=prompt('Report incident (short):','Unsafe activity reported'); if(desc){ addIncident({id:Date.now(), city:city||'Unknown', lat, lng, desc, time:new Date().toISOString()}); alert('Reported — added to local heatmap (demo).') } }
  return (<div className='card map-wrap'><MapContainer center={[pos.lat,pos.lng]} zoom={13} style={{height:'100%',width:'100%'}}><TileLayer attribution='&copy; OpenStreetMap contributors' url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png' /><Marker position={[pos.lat,pos.lng]}><Popup>You (approx)</Popup></Marker>{incidents.map((it)=>(<Marker key={it.id} position={[it.lat,it.lng]}><Popup><b>{it.desc}</b><div className='small'>{it.city} — {new Date(it.time).toLocaleString()}</div></Popup></Marker>))}{incidents.map((it,idx)=>(<Circle key={'c'+idx} center={[it.lat,it.lng]} radius={200 + (idx*80)} pathOptions={{color:'#ff7b5c', fillOpacity:0.12}} />))}{volunteers.map(v=>(<Marker key={'v'+v.id} position={[v.lat,v.lng]}><Popup><b>Volunteer: {v.name}</b></Popup></Marker>))}<MapClickLayer onClick={handleMapClick} /></MapContainer></div>) }
