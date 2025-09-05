const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const haversine = (lat1,lon1,lat2,lon2)=>{
  function toRad(x){return x*Math.PI/180}
  const R=6371 // km
  const dLat=toRad(lat2-lat1); const dLon=toRad(lon2-lon1)
  const a = Math.sin(dLat/2)*Math.sin(dLat/2) + Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*Math.sin(dLon/2)*Math.sin(dLon/2)
  const c = 2*Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
  return R*c
}
const app = express()
app.use(cors()); app.use(bodyParser.json())
let incidents = [
  {id:1,city:'Jaipur',lat:26.9124,lng:75.7873,desc:'Harassment near bus stop',time:new Date().toISOString()},
  {id:2,city:'Delhi',lat:28.6139,lng:77.2090,desc:'Poor lighting',time:new Date().toISOString()},
  {id:3,city:'Mumbai',lat:19.0760,lng:72.8777,desc:'Crowded area',time:new Date().toISOString()},
  {id:4,city:'Pune',lat:18.5204,lng:73.8567,desc:'Previous SOS',time:new Date().toISOString()}
]
let volunteers = [
  {id:101,name:'Priya Sharma',lat:28.62,lng:77.21,phone:'+911234567890'},
  {id:102,name:'Rajesh Kumar',lat:26.91,lng:75.79,phone:'+919876543210'}
]
let alerts = []

app.get('/api/safety',(req,res)=>{
  const base = 90
  const score = Math.max(10, base - (incidents.length * 8))
  res.json({score})
})

app.get('/api/incidents',(req,res)=> res.json({items:incidents}))
app.post('/api/incidents',(req,res)=>{ const it=req.body; it.id=Date.now(); incidents.unshift(it); res.json({ok:true,id:it.id})})

app.get('/api/volunteers',(req,res)=> res.json({items:volunteers}))
app.post('/api/volunteers',(req,res)=>{ const v=req.body; v.id=Date.now(); volunteers.unshift(v); res.json({ok:true,id:v.id})})

app.post('/api/alerts',(req,res)=>{
  const {mode, time, lat, lng} = req.body
  // find nearest volunteer
  let nearest = null; let nd = 9999
  for(const v of volunteers){
    const d = haversine(lat||28.6139, lng||77.2090, v.lat, v.lng)
    if(d < nd){ nd = d; nearest = v }
  }
  const alert = {id:Date.now(), mode, time, lat, lng, assigned: nearest? {id:nearest.id,name:nearest.name,phone:nearest.phone, distance_km: nd.toFixed(2)}:null}
  alerts.unshift(alert)
  console.log('ALERT:', alert)
  res.json({ok:true, alert})
})

const port = process.env.PORT || 4000
app.listen(port, ()=> console.log('Advanced backend running on', port))
