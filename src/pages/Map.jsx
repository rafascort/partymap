import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from 'leaflet';
import { SearchIcon, PlayIcon, StarIcon, PinkPinIcon } from "../components/Icons";

const customIcon = new L.DivIcon({
  html: PinkPinIcon,
  className: "bg-transparent",
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40]
});

const MOCK_PARTIES = [
  { 
    id: 1, 
    title: "Local 1", 
    rating: 5.0, 
    lat: -23.55052, 
    lng: -46.633308, 
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=300&q=80"
  },
  { 
    id: 2, 
    title: "Local 2", 
    rating: 4.8, 
    lat: -23.55800, 
    lng: -46.64000, 
    image: "https://images.unsplash.com/photo-1576016770956-debb63d92058?auto=format&fit=crop&w=300&q=80"
  },
  { 
    id: 3, 
    title: "Local 3", 
    rating: 4.5, 
    lat: -23.54500, 
    lng: -46.62000, 
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=300&q=80"
  },
  { 
    id: 4, 
    title: "Local 4", 
    rating: 4.9, 
    lat: -23.56500, 
    lng: -46.65000, 
    image: "https://images.unsplash.com/photo-1600596542815-27bfefd02379?auto=format&fit=crop&w=300&q=80"
  }
];

export const Map = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const center = [-23.55052, -46.633308];
  
  const gradientBg = { background: "linear-gradient(90deg, #FF50A8 0%, #F4865E 100%)" };

  const filteredParties = MOCK_PARTIES.filter(party => 
    party.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative w-full h-full flex flex-col font-['Poppins']">
      
      <div className="absolute top-0 left-0 right-0 z-[1000] p-4 flex flex-col gap-3 pointer-events-none">
        <div className="pointer-events-auto relative w-full max-w-md mx-auto">
           <div 
             className="w-full h-12 rounded-full border-[3px] border-black flex items-center px-4 shadow-lg"
             style={gradientBg}
           >
              <input 
                type="text"
                placeholder="Pesquisar"
                className="bg-transparent text-white font-bold text-xl flex-1 text-center placeholder-white/80 outline-none drop-shadow-md"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <div className="bg-transparent">
                <SearchIcon />
              </div>
           </div>
        </div>

        <div className="pointer-events-auto flex justify-center gap-3">
            {['preço', 'música', 'distância'].map((filter) => (
                <button 
                    key={filter}
                    className="px-4 py-1 rounded-full border-[2px] border-black text-white font-bold text-sm shadow-md hover:scale-105 transition-transform"
                    style={gradientBg}
                >
                    {filter}
                </button>
            ))}
        </div>
      </div>

      <div className="flex-1 w-full h-full z-0">
        <MapContainer 
            center={center} 
            zoom={13} 
            style={{ width: "100%", height: "100%" }} 
            zoomControl={false}
        >
            <TileLayer
                attribution='&copy; OpenStreetMap'
                url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
            />

            {filteredParties.map(party => (
                <Marker
                    key={party.id}
                    position={[party.lat, party.lng]}
                    icon={customIcon}
                >
                    <Popup 
                      closeButton={false} 
                      className="custom-popup"
                      maxWidth={300}
                      minWidth={250}
                    >
                        <div 
                            className="relative w-60 h-52 rounded-[35px] flex flex-col items-center justify-center p-2 overflow-hidden"
                            style={{
                                ...gradientBg,
                                borderTopLeftRadius: '50px', 
                            }}
                        >
                            <h2 className="absolute top-4 right-6 text-white font-black text-2xl tracking-wide drop-shadow-md z-10">
                                {party.title}
                            </h2>

                            <div className="absolute bottom-3 right-3 w-32 h-32 rounded-full border-4 border-white overflow-hidden shadow-lg bg-white z-10">
                                <img src={party.image} alt={party.title} className="w-full h-full object-cover" />
                            </div>

                            <div className="absolute bottom-4 left-4 flex items-center gap-1 z-10">
                                <StarIcon />
                                <span className="text-white text-3xl font-bold">{party.rating}</span>
                            </div>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
      </div>

      <style>{`
        .leaflet-popup-content-wrapper {
          padding: 0;
          background: transparent;
          box-shadow: none;
          border: none;
        }
        .leaflet-popup-content {
          margin: 0;
          width: auto !important;
        }
        .leaflet-popup-tip {
          background: #F4865E;
        }
      `}</style>

      <button 
        className="absolute bottom-6 right-4 w-16 h-16 rounded-full border-[3px] border-black flex items-center justify-center shadow-xl z-[900] bg-[#89CFF0] hover:scale-110 transition-transform"
      >
        <div className="w-10 h-10 bg-[#FF50A8] rounded-full flex items-center justify-center border border-black">
             <PlayIcon />
        </div>
      </button>
    </div>
  );
};