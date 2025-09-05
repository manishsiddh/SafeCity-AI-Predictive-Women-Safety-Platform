import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { IncidentProvider } from './context/IncidentContext'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'

export default function App(){
  return (<IncidentProvider><div className='app'><div className='header'><h1>SafeCity+ AI — Advanced MVP</h1><div className='small'>Predictive Safety • Crowdsourced Heatmap • Discreet SOS</div></div><div className='nav card'><Link to='/'>Home</Link><Link to='/dashboard'>Dashboard</Link></div><Routes><Route path='/' element={<Home/>} /><Route path='/dashboard' element={<Dashboard/>} /></Routes><div className='footer'>Demo prototype for ISF 100K Innovation Challenge — SafeCity+ AI</div></div></IncidentProvider>)
}
