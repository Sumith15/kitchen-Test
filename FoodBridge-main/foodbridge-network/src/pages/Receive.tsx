// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Check, Search, MapPin, Navigation, Loader2 } from "lucide-react";
// import { toast } from "sonner";
// import { useAuth } from "@/context/AuthContext";
// import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from "react-leaflet";
// import "leaflet/dist/leaflet.css";
// import L from 'leaflet';
// import icon from 'leaflet/dist/images/marker-icon.png';
// import iconShadow from 'leaflet/dist/images/marker-shadow.png';

// const DefaultIcon = L.icon({
//   iconUrl: icon, shadowUrl: iconShadow,
//   iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34]
// });
// L.Marker.prototype.options.icon = DefaultIcon;

// const LocationMarker = ({ setPos, pos }: { setPos: (latlng: { lat: number, lng: number }) => void, pos: { lat: number, lng: number } | null }) => {
//   useMapEvents({
//     click(e) { setPos(e.latlng); },
//   });
//   return pos ? <Marker position={pos} /> : null;
// };

// const ChangeView = ({ center }: { center: { lat: number, lng: number } }) => {
//   const map = useMap();
//   map.setView(center, 15); 
//   return null;
// };

// const Receive = () => {
//   const { user } = useAuth();
//   const [donations, setDonations] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
  
//   const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);
//   const [mapCenter, setMapCenter] = useState<{lat: number, lng: number}>({ lat: 17.3850, lng: 78.4867 });
//   const [showLocModal, setShowLocModal] = useState(false);
//   const [pickerMode, setPickerMode] = useState(false);
//   const [selectedDonationId, setSelectedDonationId] = useState<string | null>(null);
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const [searchQuery, setSearchQuery] = useState("");
//   const [isSearching, setIsSearching] = useState(false);

//   useEffect(() => {
//     fetchAvailableDonations();
//   }, [user]);

//   const fetchAvailableDonations = async () => {
//     try {
//       // 1. Fetch available pending donations
//       const resPending = await fetch("http://10.250.30.97:5000/api/donations?status=pending");
//       const dataPending = await resPending.json();
      
//       // 2. Fetch MY accepted donations (so they stay on screen to show tracking!)
//       let dataMy = [];
//       if (user?.id) {
//           const resMy = await fetch(`http://10.250.30.97:5000/api/donations?receiverId=${user.id}`);
//           const rawMy = await resMy.json();
//           // Filter to only show active ones, not delivered/expired
//           dataMy = rawMy.filter((d: any) => ["searching_agent", "assigned", "transit"].includes(d.status));
//       }
      
//       // Combine them (Active ones first)
//       setDonations([...dataMy, ...dataPending]);
//     } catch (err) { 
//       toast.error("Could not load feed"); 
//     } finally { 
//       setLoading(false); 
//     }
//   };

//   const handleSearch = async () => {
//     if (!searchQuery) return;
//     setIsSearching(true);
//     try {
//         const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}`);
//         const data = await res.json();
//         if (data && data.length > 0) {
//             const firstResult = data[0];
//             const newLoc = { lat: parseFloat(firstResult.lat), lng: parseFloat(firstResult.lon) };
//             setMapCenter(newLoc);
//             setLocation(newLoc);
//             toast.success(`Found: ${firstResult.display_name.split(",")[0]}`);
//         } else {
//             toast.error("Location not found");
//         }
//     } catch (error) { toast.error("Search failed"); } 
//     finally { setIsSearching(false); }
//   };

//   const initiateAccept = (id: string) => {
//     setSelectedDonationId(id);
//     setShowLocModal(true);
//     setPickerMode(false);
//     setLocation(null);
//     setSearchQuery("");
//   };

//   const useCurrentLocation = () => {
//     if (!navigator.geolocation) {
//         toast.error("Geolocation not supported");
//         return;
//     }
//     toast.info("Fetching GPS...");
//     navigator.geolocation.getCurrentPosition(
//         (pos) => {
//             const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
//             setLocation(loc);
//             confirmAccept(loc); 
//         },
//         () => {
//             toast.error("GPS Denied. Please pick on map.");
//             setPickerMode(true);
//         }
//     );
//   };

//   const confirmAccept = async (finalLoc: { lat: number, lng: number }) => {
//     if (!selectedDonationId) return;
    
//     setIsSubmitting(true);
//     setShowLocModal(false);

//     try {
//         await fetch(`http://10.250.30.97:5000/api/donation/${selectedDonationId}/accept`, {
//             method: "PUT",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({ 
//                 receiverId: user?.id, 
//                 receiverName: user?.organization || user?.name,
//                 location: finalLoc 
//             })
//         });
        
//         toast.success("Request Sent! Searching for nearby agents...");
        
//         // Update it locally to show "Searching..." immediately instead of disappearing
//         setDonations(prev => prev.map(d => 
//             d._id === selectedDonationId ? { ...d, status: "searching_agent" } : d
//         ));
//     } catch (err) { 
//         toast.error("Failed to accept"); 
//     } finally {
//         setIsSubmitting(false);
//         setSelectedDonationId(null);
//     }
//   };

//   return (
//     <div className="min-h-screen pt-24 px-4 max-w-4xl mx-auto relative">
//       <h1 className="text-3xl font-display font-bold mb-8">Incoming <span className="gradient-text">Donations</span></h1>
      
//       {/* --- LOCATION MODAL --- */}
//       <AnimatePresence>
//         {showLocModal && (
//           <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
//             <motion.div initial={{scale:0.9}} animate={{scale:1}} className="bg-[#0B0F1A] border border-white/10 p-6 rounded-2xl w-full max-w-md shadow-2xl">
//               <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
//                 <MapPin className="text-primary" /> Confirm Delivery Location
//               </h2>

//               {!pickerMode ? (
//                 <div className="space-y-3">
//                   <button onClick={useCurrentLocation} className="w-full py-4 rounded-xl bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 transition-all flex items-center justify-center gap-2 font-bold">
//                     <Navigation className="w-5 h-5" /> Use Current Location
//                   </button>
//                   <div className="text-center text-muted-foreground text-xs font-bold my-2">- OR -</div>
//                   <button onClick={() => setPickerMode(true)} className="w-full py-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all font-semibold flex items-center justify-center gap-2">
//                     <MapPin className="w-5 h-5" /> Select on Map
//                   </button>
//                   <button onClick={() => setShowLocModal(false)} className="w-full py-2 text-sm text-muted-foreground hover:text-white mt-2">Cancel</button>
//                 </div>
//               ) : (
//                 <div className="space-y-4">
//                   <div className="flex gap-2">
//                     <input 
//                         type="text" 
//                         placeholder="Search location (e.g., Charminar)" 
//                         value={searchQuery}
//                         onChange={(e) => setSearchQuery(e.target.value)}
//                         onKeyDown={(e) => e.key === "Enter" && handleSearch()}
//                         className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-primary"
//                     />
//                     <button onClick={handleSearch} disabled={isSearching} className="bg-white/10 p-2 rounded-lg hover:bg-white/20">
//                         {isSearching ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
//                     </button>
//                   </div>

//                   <p className="text-xs text-muted-foreground">Search or tap on the map to pin location.</p>
                  
//                   <div className="h-64 rounded-xl overflow-hidden border border-white/10 relative">
//                     <MapContainer center={mapCenter} zoom={13} style={{ height: "100%", width: "100%" }}>
//                       <ChangeView center={mapCenter} />
//                       <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
//                       <LocationMarker setPos={setLocation} pos={location} />
//                     </MapContainer>
//                   </div>

//                   <div className="flex gap-3">
//                     <button onClick={() => setPickerMode(false)} className="flex-1 py-3 rounded-lg border border-white/10 text-muted-foreground hover:bg-white/5">Back</button>
//                     <button onClick={() => location && confirmAccept(location)} className="flex-1 py-3 rounded-lg bg-primary text-black font-bold disabled:opacity-50 hover:bg-primary/90" disabled={!location}>
//                       Confirm
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* --- DONATION LIST --- */}
//       {loading ? <Loader2 className="animate-spin mx-auto" /> : (
//         <AnimatePresence>
//             {donations.length === 0 ? (
//                 <div className="glass-card p-8 text-center text-muted-foreground">
//                     <Search className="w-12 h-12 mx-auto mb-3 opacity-20" />
//                     No pending donations. Check back later.
//                 </div>
//             ) : (
//                 donations.map(d => (
//                     <motion.div key={d._id} initial={{opacity:0}} animate={{opacity:1}} className="glass-card p-6 border-l-4 border-emerald-500 mb-4">
//                         <div className="flex justify-between items-center">
//                             <div>
//                                 <h3 className="text-xl font-bold">{d.foodType}</h3>
//                                 <p className="text-emerald-400">{d.quantity}kg • {d.donor?.name}</p>
//                                 <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
//                                     <MapPin className="w-3 h-3" /> {d.location?.lat ? "Location Provided" : "Unknown Location"}
//                                 </p>
//                             </div>
                            
//                             {/* --- CONDITIONAL ACTIONS --- */}
//                             {d.status === "assigned" || d.status === "transit" ? (
//                                 <button 
//                                     onClick={() => window.location.href = `/agent/${d._id}`} 
//                                     className="bg-primary/20 hover:bg-primary/40 text-primary border border-primary/50 px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors"
//                                 >
//                                     <Navigation className="w-4 h-4" /> Track Volunteer
//                                 </button>
//                             ) : d.status === "searching_agent" ? (
//                                 <button disabled className="btn-glow-solid opacity-50 px-6 py-2 flex items-center gap-2 cursor-not-allowed">
//                                     <Loader2 className="w-4 h-4 animate-spin" /> Searching...
//                                 </button>
//                             ) : (
//                                 <button onClick={() => initiateAccept(d._id)} disabled={isSubmitting} className="btn-glow-solid px-6 py-2 flex items-center gap-2">
//                                     <Check className="w-4 h-4" /> Accept
//                                 </button>
//                             )}
//                         </div>
//                     </motion.div>
//                 ))
//             )}
//         </AnimatePresence>
//       )}
//     </div>
//   );
// };

// export default Receive;








// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Check, Search, MapPin, Navigation, Loader2 } from "lucide-react";
// import { toast } from "sonner";
// import { useAuth } from "@/context/AuthContext";
// import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from "react-leaflet";
// import { useNavigate } from "react-router-dom"; // --- IMPORT ADDED ---
// import "leaflet/dist/leaflet.css";
// import L from 'leaflet';
// import icon from 'leaflet/dist/images/marker-icon.png';
// import iconShadow from 'leaflet/dist/images/marker-shadow.png';

// const DefaultIcon = L.icon({
//   iconUrl: icon, shadowUrl: iconShadow,
//   iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34]
// });
// L.Marker.prototype.options.icon = DefaultIcon;

// const LocationMarker = ({ setPos, pos }: { setPos: (latlng: { lat: number, lng: number }) => void, pos: { lat: number, lng: number } | null }) => {
//   useMapEvents({
//     click(e) { setPos(e.latlng); },
//   });
//   return pos ? <Marker position={pos} /> : null;
// };

// const ChangeView = ({ center }: { center: { lat: number, lng: number } }) => {
//   const map = useMap();
//   map.setView(center, 15); 
//   return null;
// };

// const Receive = () => {
//   const { user } = useAuth();
//   const navigate = useNavigate(); // --- HOOK ADDED ---
//   const [donations, setDonations] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
  
//   const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);
//   const [mapCenter, setMapCenter] = useState<{lat: number, lng: number}>({ lat: 17.3850, lng: 78.4867 });
//   const [showLocModal, setShowLocModal] = useState(false);
//   const [pickerMode, setPickerMode] = useState(false);
//   const [selectedDonationId, setSelectedDonationId] = useState<string | null>(null);
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const [searchQuery, setSearchQuery] = useState("");
//   const [isSearching, setIsSearching] = useState(false);

//   useEffect(() => {
//     fetchAvailableDonations();
//   }, [user]);

//   const fetchAvailableDonations = async () => {
//     try {
//       // 1. Fetch available pending donations
//       const resPending = await fetch("http://10.250.30.97:5000/api/donations?status=pending");
//       const dataPending = await resPending.json();
      
//       // 2. Fetch MY accepted donations (so they stay on screen to show tracking!)
//       let dataMy = [];
//       if (user?.id) {
//           const resMy = await fetch(`http://10.250.30.97:5000/api/donations?receiverId=${user.id}`);
//           const rawMy = await resMy.json();
//           // Filter to only show active ones, not delivered/expired
//           dataMy = rawMy.filter((d: any) => ["searching_agent", "assigned", "transit"].includes(d.status));
//       }
      
//       // Combine them (Active ones first)
//       setDonations([...dataMy, ...dataPending]);
//     } catch (err) { 
//       toast.error("Could not load feed"); 
//     } finally { 
//       setLoading(false); 
//     }
//   };

//   const handleSearch = async () => {
//     if (!searchQuery) return;
//     setIsSearching(true);
//     try {
//         const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}`);
//         const data = await res.json();
//         if (data && data.length > 0) {
//             const firstResult = data[0];
//             const newLoc = { lat: parseFloat(firstResult.lat), lng: parseFloat(firstResult.lon) };
//             setMapCenter(newLoc);
//             setLocation(newLoc);
//             toast.success(`Found: ${firstResult.display_name.split(",")[0]}`);
//         } else {
//             toast.error("Location not found");
//         }
//     } catch (error) { toast.error("Search failed"); } 
//     finally { setIsSearching(false); }
//   };

//   const initiateAccept = (id: string) => {
//     setSelectedDonationId(id);
//     setShowLocModal(true);
//     setPickerMode(false);
//     setLocation(null);
//     setSearchQuery("");
//   };

//   const useCurrentLocation = () => {
//     if (!navigator.geolocation) {
//         toast.error("Geolocation not supported");
//         return;
//     }
//     toast.info("Fetching GPS...");
//     navigator.geolocation.getCurrentPosition(
//         (pos) => {
//             const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
//             setLocation(loc);
//             confirmAccept(loc); 
//         },
//         () => {
//             toast.error("GPS Denied. Please pick on map.");
//             setPickerMode(true);
//         }
//     );
//   };

//   const confirmAccept = async (finalLoc: { lat: number, lng: number }) => {
//     if (!selectedDonationId) return;
    
//     setIsSubmitting(true);
//     setShowLocModal(false);

//     try {
//         await fetch(`http://10.250.30.97:5000/api/donation/${selectedDonationId}/accept`, {
//             method: "PUT",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({ 
//                 receiverId: user?.id, 
//                 receiverName: user?.organization || user?.name,
//                 location: finalLoc 
//             })
//         });
        
//         toast.success("Request Sent! Searching for nearby agents...");
        
//         // Update it locally to show "Searching..." immediately instead of disappearing
//         setDonations(prev => prev.map(d => 
//             d._id === selectedDonationId ? { ...d, status: "searching_agent" } : d
//         ));
//     } catch (err) { 
//         toast.error("Failed to accept"); 
//     } finally {
//         setIsSubmitting(false);
//         setSelectedDonationId(null);
//     }
//   };

//   return (
//     <div className="min-h-screen pt-24 px-4 max-w-4xl mx-auto relative">
//       <h1 className="text-3xl font-display font-bold mb-8">Incoming <span className="gradient-text">Donations</span></h1>
      
//       {/* --- LOCATION MODAL --- */}
//       <AnimatePresence>
//         {showLocModal && (
//           <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
//             <motion.div initial={{scale:0.9}} animate={{scale:1}} className="bg-[#0B0F1A] border border-white/10 p-6 rounded-2xl w-full max-w-md shadow-2xl">
//               <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
//                 <MapPin className="text-primary" /> Confirm Delivery Location
//               </h2>

//               {!pickerMode ? (
//                 <div className="space-y-3">
//                   <button onClick={useCurrentLocation} className="w-full py-4 rounded-xl bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 transition-all flex items-center justify-center gap-2 font-bold">
//                     <Navigation className="w-5 h-5" /> Use Current Location
//                   </button>
//                   <div className="text-center text-muted-foreground text-xs font-bold my-2">- OR -</div>
//                   <button onClick={() => setPickerMode(true)} className="w-full py-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all font-semibold flex items-center justify-center gap-2">
//                     <MapPin className="w-5 h-5" /> Select on Map
//                   </button>
//                   <button onClick={() => setShowLocModal(false)} className="w-full py-2 text-sm text-muted-foreground hover:text-white mt-2">Cancel</button>
//                 </div>
//               ) : (
//                 <div className="space-y-4">
//                   <div className="flex gap-2">
//                     <input 
//                         type="text" 
//                         placeholder="Search location (e.g., Charminar)" 
//                         value={searchQuery}
//                         onChange={(e) => setSearchQuery(e.target.value)}
//                         onKeyDown={(e) => e.key === "Enter" && handleSearch()}
//                         className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-primary"
//                     />
//                     <button onClick={handleSearch} disabled={isSearching} className="bg-white/10 p-2 rounded-lg hover:bg-white/20">
//                         {isSearching ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
//                     </button>
//                   </div>

//                   <p className="text-xs text-muted-foreground">Search or tap on the map to pin location.</p>
                  
//                   <div className="h-64 rounded-xl overflow-hidden border border-white/10 relative">
//                     <MapContainer center={mapCenter} zoom={13} style={{ height: "100%", width: "100%" }}>
//                       <ChangeView center={mapCenter} />
//                       <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
//                       <LocationMarker setPos={setLocation} pos={location} />
//                     </MapContainer>
//                   </div>

//                   <div className="flex gap-3">
//                     <button onClick={() => setPickerMode(false)} className="flex-1 py-3 rounded-lg border border-white/10 text-muted-foreground hover:bg-white/5">Back</button>
//                     <button onClick={() => location && confirmAccept(location)} className="flex-1 py-3 rounded-lg bg-primary text-black font-bold disabled:opacity-50 hover:bg-primary/90" disabled={!location}>
//                       Confirm
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* --- DONATION LIST --- */}
//       {loading ? <Loader2 className="animate-spin mx-auto" /> : (
//         <AnimatePresence>
//             {donations.length === 0 ? (
//                 <div className="glass-card p-8 text-center text-muted-foreground">
//                     <Search className="w-12 h-12 mx-auto mb-3 opacity-20" />
//                     No pending donations. Check back later.
//                 </div>
//             ) : (
//                 donations.map(d => (
//                     <motion.div key={d._id} initial={{opacity:0}} animate={{opacity:1}} className="glass-card p-6 border-l-4 border-emerald-500 mb-4">
//                         <div className="flex justify-between items-center">
//                             <div>
//                                 <h3 className="text-xl font-bold">{d.foodType}</h3>
//                                 <p className="text-emerald-400">{d.quantity}kg • {d.donor?.name}</p>
//                                 <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
//                                     <MapPin className="w-3 h-3" /> {d.location?.lat ? "Location Provided" : "Unknown Location"}
//                                 </p>
//                             </div>
                            
//                             {/* --- CONDITIONAL ACTIONS --- */}
//                             {d.status === "assigned" || d.status === "transit" ? (
//                                 <button 
//                                     onClick={() => navigate(`/agent/${d._id}`)} // --- CHANGED TO NAVIGATE ---
//                                     className="bg-primary/20 hover:bg-primary/40 text-primary border border-primary/50 px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors"
//                                 >
//                                     <Navigation className="w-4 h-4" /> Track Volunteer
//                                 </button>
//                             ) : d.status === "searching_agent" ? (
//                                 <button disabled className="btn-glow-solid opacity-50 px-6 py-2 flex items-center gap-2 cursor-not-allowed">
//                                     <Loader2 className="w-4 h-4 animate-spin" /> Searching...
//                                 </button>
//                             ) : (
//                                 <button onClick={() => initiateAccept(d._id)} disabled={isSubmitting} className="btn-glow-solid px-6 py-2 flex items-center gap-2">
//                                     <Check className="w-4 h-4" /> Accept
//                                 </button>
//                             )}
//                         </div>
//                     </motion.div>
//                 ))
//             )}
//         </AnimatePresence>
//       )}
//     </div>
//   );
// };

// export default Receive;



import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Search, MapPin, Navigation, Loader2, Truck, Lock, ShieldCheck, ScanLine, AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from "react-leaflet";
import { useNavigate } from "react-router-dom";
import QRCode from "react-qr-code"; // 📦 npm install react-qr-code
import "leaflet/dist/leaflet.css";
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

// --- CONFIG ---
const API_URL = "http://10.250.30.97:5000";
const SHELTER_LOCATION = { lat: 17.3850, lng: 78.4867 }; // 📍 TARGET LOCATION (e.g., Charminar)

// --- ICONS ---
const DefaultIcon = L.icon({
  iconUrl: icon, shadowUrl: iconShadow,
  iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34]
});
L.Marker.prototype.options.icon = DefaultIcon;

// --- HELPERS ---
const getDistanceFromLatLonInMeters = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const R = 6371e3; 
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon/2) * Math.sin(dLon/2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
};

const LocationMarker = ({ setPos, pos }: { setPos: (latlng: { lat: number, lng: number }) => void, pos: { lat: number, lng: number } | null }) => {
  useMapEvents({ click(e) { setPos(e.latlng); }, });
  return pos ? <Marker position={pos} /> : null;
};

const ChangeView = ({ center }: { center: { lat: number, lng: number } }) => {
  const map = useMap();
  useEffect(() => { map.setView(center, 15); }, [center]);
  return null;
};

const Receive = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  // --- DATA STATE ---
  const [donations, setDonations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // --- SEARCH & LOCATION STATE ---
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);
  const [mapCenter, setMapCenter] = useState<{lat: number, lng: number}>(SHELTER_LOCATION);
  const [showLocModal, setShowLocModal] = useState(false);
  const [pickerMode, setPickerMode] = useState(false);
  const [selectedDonationId, setSelectedDonationId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  // --- 🛡️ GEO-FENCE QR STATE ---
  const [showQRModal, setShowQRModal] = useState(false);
  const [activeQRDonation, setActiveQRDonation] = useState<any>(null);
  const [myGPS, setMyGPS] = useState<{lat: number, lng: number} | null>(null);
  const [distanceToShelter, setDistanceToShelter] = useState<number | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(false);

  useEffect(() => {
    fetchAvailableDonations();
    
    // Start continuous GPS tracking for Geo-Fencing
    if (navigator.geolocation) {
        const watchId = navigator.geolocation.watchPosition(
            (pos) => {
                const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
                setMyGPS(coords);
                
                // Real-time Distance Check
                const dist = getDistanceFromLatLonInMeters(coords.lat, coords.lng, SHELTER_LOCATION.lat, SHELTER_LOCATION.lng);
                setDistanceToShelter(Math.round(dist));
                
                if (dist <= 50) setIsUnlocked(true); // 🔓 Unlock if within 50m
                else setIsUnlocked(false);
            },
            (err) => console.error(err),
            { enableHighAccuracy: true }
        );
        return () => navigator.geolocation.clearWatch(watchId);
    }
  }, [user]);

  const fetchAvailableDonations = async () => {
    try {
      const resPending = await fetch(`${API_URL}/api/donations?status=pending`);
      const dataPending = await resPending.json();
      
      let dataMy = [];
      if (user?.id) {
          const resMy = await fetch(`${API_URL}/api/donations?receiverId=${user.id}`);
          const rawMy = await resMy.json();
          dataMy = rawMy.filter((d: any) => ["searching_agent", "assigned", "transit"].includes(d.status));
      }
      setDonations([...dataMy, ...dataPending]);
    } catch (err) { toast.error("Could not load feed"); } 
    finally { setLoading(false); }
  };

  const handleSearch = async () => {
    if (!searchQuery) return;
    setIsSearching(true);
    try {
        const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}`);
        const data = await res.json();
        if (data && data.length > 0) {
            const newLoc = { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
            setMapCenter(newLoc);
            setLocation(newLoc);
            toast.success(`Found: ${data[0].display_name.split(",")[0]}`);
        } else { toast.error("Location not found"); }
    } catch (error) { toast.error("Search failed"); } 
    finally { setIsSearching(false); }
  };

  const initiateAccept = (id: string) => {
    setSelectedDonationId(id);
    setShowLocModal(true);
    setPickerMode(false);
    setLocation(null);
  };

  const useCurrentLocation = () => {
    if (!navigator.geolocation) return toast.error("Geolocation not supported");
    toast.info("Fetching GPS...");
    navigator.geolocation.getCurrentPosition(
        (pos) => {
            const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
            setLocation(loc);
            confirmAccept(loc); 
        },
        () => { toast.error("GPS Denied. Please pick on map."); setPickerMode(true); }
    );
  };

  const confirmAccept = async (finalLoc: { lat: number, lng: number }) => {
    if (!selectedDonationId) return;
    setIsSubmitting(true);
    setShowLocModal(false);

    try {
        await fetch(`${API_URL}/api/donation/${selectedDonationId}/accept`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ 
                receiverId: user?.id, 
                receiverName: user?.organization || user?.name,
                location: finalLoc 
            })
        });
        toast.success("Request Sent! Searching for nearby agents...");
        setDonations(prev => prev.map(d => d._id === selectedDonationId ? { ...d, status: "searching_agent" } : d));
    } catch (err) { toast.error("Failed to accept"); } 
    finally { setIsSubmitting(false); setSelectedDonationId(null); }
  };

  // --- DEMO SIMULATION HANDLERS ---
  const openQRModal = (donation: any) => {
      setActiveQRDonation(donation);
      setShowQRModal(true);
      // Recalculate immediate distance
      if (myGPS) {
          const dist = getDistanceFromLatLonInMeters(myGPS.lat, myGPS.lng, SHELTER_LOCATION.lat, SHELTER_LOCATION.lng);
          setDistanceToShelter(Math.round(dist));
          setIsUnlocked(dist <= 50);
      }
  };

  const simulateArrival = () => {
      setMyGPS({ ...SHELTER_LOCATION }); // Teleport to shelter
      setDistanceToShelter(0);
      setIsUnlocked(true);
      toast.success("📍 DEMO: Arrival Simulated! QR Unlocked.");
  };

  return (
    <div className="min-h-screen pt-24 px-4 max-w-4xl mx-auto relative pb-20">
      <h1 className="text-3xl font-display font-bold mb-8">Incoming <span className="gradient-text">Donations</span></h1>
      
      {/* --- 1. LOCATION PICKER MODAL --- */}
      <AnimatePresence>
        {showLocModal && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <motion.div initial={{scale:0.9}} animate={{scale:1}} className="bg-[#0B0F1A] border border-white/10 p-6 rounded-2xl w-full max-w-md shadow-2xl">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <MapPin className="text-primary" /> Confirm Delivery Location
              </h2>

              {!pickerMode ? (
                <div className="space-y-3">
                  <button onClick={useCurrentLocation} className="w-full py-4 rounded-xl bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 transition-all flex items-center justify-center gap-2 font-bold">
                    <Navigation className="w-5 h-5" /> Use Current Location
                  </button>
                  <div className="text-center text-muted-foreground text-xs font-bold my-2">- OR -</div>
                  <button onClick={() => setPickerMode(true)} className="w-full py-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all font-semibold flex items-center justify-center gap-2">
                    <MapPin className="w-5 h-5" /> Select on Map
                  </button>
                  <button onClick={() => setShowLocModal(false)} className="w-full py-2 text-sm text-muted-foreground hover:text-white mt-2">Cancel</button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <input type="text" placeholder="Search location..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleSearch()} className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-primary" />
                    <button onClick={handleSearch} disabled={isSearching} className="bg-white/10 p-2 rounded-lg hover:bg-white/20">
                        {isSearching ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                    </button>
                  </div>
                  <div className="h-64 rounded-xl overflow-hidden border border-white/10 relative">
                    <MapContainer center={mapCenter} zoom={13} style={{ height: "100%", width: "100%" }}>
                      <ChangeView center={mapCenter} />
                      <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
                      <LocationMarker setPos={setLocation} pos={location} />
                    </MapContainer>
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => setPickerMode(false)} className="flex-1 py-3 rounded-lg border border-white/10 text-muted-foreground hover:bg-white/5">Back</button>
                    <button onClick={() => location && confirmAccept(location)} className="flex-1 py-3 rounded-lg bg-primary text-black font-bold disabled:opacity-50 hover:bg-primary/90" disabled={!location}>Confirm</button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- 2. GEO-FENCE QR MODAL --- */}
      <AnimatePresence>
        {showQRModal && activeQRDonation && (
            <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
                <motion.div 
                    layout
                    initial={{scale:0.9, y: 20}} animate={{scale:1, y: 0}}
                    className={`relative overflow-hidden rounded-3xl border-2 w-full max-w-sm transition-all duration-500 ${isUnlocked ? "border-emerald-500 bg-[#0B0F1A]" : "border-red-500/50 bg-[#0B0F1A]"}`}
                >
                    {/* STATUS HEADER */}
                    <div className={`w-full py-3 px-4 flex items-center justify-between ${isUnlocked ? "bg-emerald-500 text-black" : "bg-red-500/20 text-red-400"}`}>
                        <div className="flex items-center gap-2 font-bold text-sm">
                            {isUnlocked ? <ShieldCheck className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                            {isUnlocked ? "SECURE HANDSHAKE ACTIVE" : "LOCATION LOCKED"}
                        </div>
                        <button onClick={() => setShowQRModal(false)} className="text-xs font-bold hover:underline">CLOSE</button>
                    </div>

                    <div className="p-8 flex flex-col items-center justify-center min-h-[350px]">
                        <AnimatePresence mode="wait">
                            {!isUnlocked ? (
                                <motion.div key="locked" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center space-y-6">
                                    <div className="relative w-40 h-40 mx-auto flex items-center justify-center">
                                        <div className="absolute inset-0 bg-white/10 blur-xl rounded-lg" />
                                        <div className="bg-black/40 backdrop-blur-md border border-white/10 w-full h-full rounded-2xl flex flex-col items-center justify-center p-4">
                                            <Lock className="w-12 h-12 text-red-400 mb-2" />
                                            <p className="text-xs text-red-300 font-mono">ENCRYPTED</p>
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-red-400">Move closer to Shelter!</h3>
                                        <p className="text-xs text-muted-foreground mt-1">Anti-Fraud: You must be at the registered location.</p>
                                    </div>
                                    {/* DISTANCE METER */}
                                    <div className="bg-black/30 rounded-xl p-4 border border-white/5 w-full">
                                        <div className="flex justify-between text-xs mb-2">
                                            <span className="text-muted-foreground">Distance</span>
                                            <span className="font-mono font-bold text-red-400">{distanceToShelter}m</span>
                                        </div>
                                        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                                            <div className="h-full bg-red-500 transition-all duration-500" style={{ width: `${Math.max(0, 100 - ((distanceToShelter || 100) / 2))}%` }} />
                                        </div>
                                        <p className="text-[10px] text-right mt-1 text-muted-foreground">Target: &lt; 50m</p>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div key="unlocked" initial={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} className="text-center space-y-6">
                                    <div className="p-4 bg-white rounded-2xl shadow-xl shadow-emerald-500/20 mx-auto">
                                        <QRCode 
                                            value={activeQRDonation.deliveryOtp || "VERIFIED"} 
                                            size={180}
                                            fgColor="#000000"
                                            bgColor="#ffffff"
                                            level="H"
                                        />
                                    </div>
                                    <div>
                                        <h3 className="text-3xl font-mono font-bold text-emerald-400 tracking-widest">{activeQRDonation.deliveryOtp || "8921"}</h3>
                                        <p className="text-xs text-emerald-600/80 font-bold uppercase mt-1">One-Time Verification Code</p>
                                    </div>
                                    <div className="flex items-center justify-center gap-2 text-xs text-emerald-400 bg-emerald-900/30 py-2 px-4 rounded-full">
                                        <MapPin className="w-3 h-3" />
                                        <span>GPS Verified ({distanceToShelter}m)</span>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* DEMO CONTROLS */}
                    <div className="py-3 bg-white/5 border-t border-white/10 flex justify-center gap-3">
                        <span className="text-[10px] text-muted-foreground self-center uppercase tracking-widest">Demo:</span>
                        <button onClick={simulateArrival} className="text-xs bg-emerald-500/20 hover:bg-emerald-500/40 text-emerald-400 px-3 py-1 rounded border border-emerald-500/50">Simulate Arrival</button>
                        <button onClick={() => { setMyGPS({lat:0, lng:0}); setDistanceToShelter(5000); setIsUnlocked(false); }} className="text-xs bg-red-500/20 hover:bg-red-500/40 text-red-400 px-3 py-1 rounded border border-red-500/50">Reset</button>
                    </div>
                </motion.div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* --- MAIN LIST --- */}
      {loading ? <Loader2 className="animate-spin mx-auto" /> : (
        <AnimatePresence>
            {donations.length === 0 ? (
                <div className="glass-card p-8 text-center text-muted-foreground">
                    <Search className="w-12 h-12 mx-auto mb-3 opacity-20" />
                    No pending donations. Check back later.
                </div>
            ) : (
                donations.map(d => (
                    <motion.div key={d._id} initial={{opacity:0}} animate={{opacity:1}} className={`glass-card p-6 border-l-4 mb-4 ${["assigned", "transit"].includes(d.status) ? "border-blue-500 bg-blue-500/5" : "border-emerald-500"}`}>
                        <div className="flex justify-between items-center">
                            <div>
                                <h3 className="text-xl font-bold">{d.foodType}</h3>
                                <p className="text-emerald-400">{d.quantity}kg • {d.donor?.name}</p>
                                <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                                    <MapPin className="w-3 h-3" /> {d.location?.lat ? "Location Provided" : "Unknown Location"}
                                </p>
                            </div>
                            
                            {/* --- ACTION BUTTONS --- */}
                            <div className="flex flex-col gap-2 items-end">
                                {d.status === "transit" || d.status === "assigned" ? (
                                    <>
                                        <button onClick={() => navigate(`/agent/${d._id}`)} className="bg-primary/20 hover:bg-primary/40 text-primary border border-primary/50 px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 w-full justify-center">
                                            <Truck className="w-4 h-4" /> Track
                                        </button>
                                        <button onClick={() => openQRModal(d)} className="bg-emerald-500 hover:bg-emerald-600 text-black px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 w-full justify-center shadow-lg shadow-emerald-500/20">
                                            <ScanLine className="w-4 h-4" /> Verify Delivery
                                        </button>
                                    </>
                                ) : d.status === "searching_agent" ? (
                                    <button disabled className="btn-glow-solid opacity-50 px-6 py-2 flex items-center gap-2 cursor-not-allowed">
                                        <Loader2 className="w-4 h-4 animate-spin" /> Searching...
                                    </button>
                                ) : (
                                    <button onClick={() => initiateAccept(d._id)} disabled={isSubmitting} className="btn-glow-solid px-6 py-2 flex items-center gap-2">
                                        <Check className="w-4 h-4" /> Accept
                                    </button>
                                )}
                            </div>
                        </div>
                    </motion.div>
                ))
            )}
        </AnimatePresence>
      )}
    </div>
  );
};

export default Receive;