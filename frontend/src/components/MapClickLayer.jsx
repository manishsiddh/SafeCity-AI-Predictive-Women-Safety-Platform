import { useMapEvent } from 'react-leaflet'
export default function MapClickLayer({onClick}){ useMapEvent('click', onClick); return null }
