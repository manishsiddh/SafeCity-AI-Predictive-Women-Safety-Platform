import React, { createContext, useContext, useEffect, useState } from 'react'
const IncidentContext = createContext()
export function useIncidents(){ return useContext(IncidentContext) }
const seed = [
  {id:1, city:'Jaipur', lat:26.9124, lng:75.7873, desc:'Harassment reported near bus stop', time:new Date().toISOString()},
  {id:2, city:'Delhi', lat:28.6139, lng:77.2090, desc:'Poor lighting & suspected harassment', time:new Date().toISOString()},
  {id:3, city:'Mumbai', lat:19.0760, lng:72.8777, desc:'Crowded unsafe spot', time:new Date().toISOString()},
  {id:4, city:'Pune', lat:18.5204, lng:73.8567, desc:'Previous SOS logged', time:new Date().toISOString()}
]
export function IncidentProvider({children}){
  const [incidents, setIncidents] = useState(()=>{ try{ const raw = localStorage.getItem('sc_incidents'); return raw? JSON.parse(raw): seed }catch(e){ return seed } })
  const [volunteers, setVolunteers] = useState(()=>{ try{ const raw = localStorage.getItem('sc_vols'); return raw? JSON.parse(raw): [{id:101,name:'Priya Sharma',lat:28.62,lng:77.21},{id:102,name:'Rajesh Kumar',lat:26.91,lng:75.79}]}catch(e){ return [] } })
  useEffect(()=>{ localStorage.setItem('sc_incidents', JSON.stringify(incidents)) }, [incidents])
  useEffect(()=>{ localStorage.setItem('sc_vols', JSON.stringify(volunteers)) }, [volunteers])
  const addIncident = (incident)=> setIncidents(prev=> [{...incident,id:Date.now()}, ...prev])
  const clearIncidents = ()=> setIncidents([])
  const addVolunteer = (v)=> setVolunteers(prev=> [{...v,id:Date.now()}, ...prev])
  const removeVolunteer = (id)=> setVolunteers(prev=> prev.filter(x=> x.id!==id))
  return (<IncidentContext.Provider value={{incidents, addIncident, clearIncidents, volunteers, addVolunteer, removeVolunteer}}>{children}</IncidentContext.Provider>)
}
