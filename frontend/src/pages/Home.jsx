import React from 'react'
import SafetyScore from '../components/SafetyScore'
import SOSPanel from '../components/SOSPanel'
import MapView from '../components/MapView'
import IncidentList from '../components/IncidentList'
import Volunteers from '../components/Volunteers'
export default function Home(){
  return (<div><div className='controls'><div style={{flex:1}}><SafetyScore/></div><div style={{width:360}}><SOSPanel/><Volunteers/></div></div><MapView/><IncidentList/></div>)
}
