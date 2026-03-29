import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet"
import "leaflet/dist/leaflet.css"

import L from "leaflet"
import markerIcon from "leaflet/dist/images/marker-icon.png"
import markerShadow from "leaflet/dist/images/marker-shadow.png"

const customIcon = new L.Icon({
iconUrl: markerIcon,
shadowUrl: markerShadow,
iconSize: [30,45],
iconAnchor: [15,45]
})

function Map({ locations }){

return(

<MapContainer
center={[33.5731,-7.5898]}
zoom={12}
className="h-[320px] w-full rounded-2xl shadow-lg z-10"
style={{width:"70%",margin:"auto"}}
>

<TileLayer
url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
/>

{locations.map((loc,i)=>(

<Marker key={i} position={loc.position} icon={customIcon}>

<Popup>

<div className="text-center">

<h3 className="font-bold">
{loc.title}
</h3>

<p className="text-orange-500 font-semibold">
{loc.price} dh / jour
</p>

<p className="text-gray-500 text-sm">
📍 {loc.city}
</p>

</div>

</Popup>

</Marker>

))}

</MapContainer>

)

}

export default Map