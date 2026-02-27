// // import { useState, useEffect } from "react";
// // import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet";
// // import { Truck, MapPin, Navigation, PackageCheck, CheckCircle2, ExternalLink, List, Map as MapIcon, AlertTriangle, ShieldAlert, HeartHandshake, Sparkles } from "lucide-react";
// // import { useAuth } from "@/context/AuthContext";
// // import { toast } from "sonner";
// // import { motion, AnimatePresence } from "framer-motion";
// // import "leaflet/dist/leaflet.css";
// // import L from 'leaflet';
// // import icon from 'leaflet/dist/images/marker-icon.png';
// // import iconShadow from 'leaflet/dist/images/marker-shadow.png';

// // const DefaultIcon = L.icon({
// //   iconUrl: icon, shadowUrl: iconShadow,
// //   iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34]
// // });
// // L.Marker.prototype.options.icon = DefaultIcon;

// // // --- MOCK SPONSORS LIST (Hackathon Demo) ---
// // const SPONSORS = [
// //     "Google CSR", "Tech Mahindra Foundation", "Amazon Care", 
// //     "Zomato Feeding India", "Swiggy Genie", "Tata Trusts", "Local Lions Club"
// // ];

// // // Helper to get a consistent sponsor for a specific task ID
// // const getSponsor = (id: string) => {
// //     if (!id) return SPONSORS[0];
// //     // Use the last character of the ID to pick a sponsor deterministically
// //     const index = id.charCodeAt(id.length - 1) % SPONSORS.length;
// //     return SPONSORS[index];
// // };

// // // --- MATH & UTILITY HELPERS ---
// // const calcDist = (loc1: {lat: number, lng: number}, loc2: {lat: number, lng: number}) => {
// //     if (!loc1 || !loc2) return 999;
// //     const R = 6371; 
// //     const dLat = (loc2.lat - loc1.lat) * Math.PI / 180;
// //     const dLon = (loc2.lng - loc1.lng) * Math.PI / 180;
// //     const a = Math.sin(dLat/2) * Math.sin(dLat/2) + Math.cos(loc1.lat * Math.PI / 180) * Math.cos(loc2.lat * Math.PI / 180) * Math.sin(dLon/2) * Math.sin(dLon/2);
// //     return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
// // };

// // const parseTimeToMins = (timeStr: string) => {
// //     if(!timeStr) return 120; 
// //     const str = timeStr.toLowerCase();
// //     const val = parseFloat(str);
// //     if (isNaN(val)) return 120;
// //     if (str.includes('hour') || str.includes('hr')) return val * 60;
// //     return val; 
// // };

// // const createNumberedIcon = (num: number, isPickup: boolean, isUrgent: boolean = false) => {
// //     const color = isUrgent ? '#EF4444' : (isPickup ? '#00FFB2' : '#3B82F6'); 
// //     return L.divIcon({
// //         className: 'custom-div-icon',
// //         html: `<div style="background-color: ${color}; color: ${isPickup && !isUrgent ? 'black' : 'white'}; width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; border: 2px solid white; box-shadow: 0 0 8px rgba(0,0,0,0.5);">${num}</div>`,
// //         iconSize: [28, 28],
// //         iconAnchor: [14, 14]
// //     });
// // };

// // const RecenterMap = ({ lat, lng }: { lat: number, lng: number }) => {
// //   const map = useMap();
// //   useEffect(() => { map.setView([lat, lng], map.getZoom()); }, [lat, lng, map]);
// //   return null;
// // };

// // const Volunteer = () => {
// //   const { user } = useAuth();
// //   const [activeTab, setActiveTab] = useState<"requests" | "routes">("requests");
// //   const [availableTasks, setAvailableTasks] = useState<any[]>([]); 
// //   const [myTasks, setMyTasks] = useState<any[]>([]); 
// //   const [agentLoc, setAgentLoc] = useState<[number, number] | null>(null);

// //   useEffect(() => {
// //     if (!navigator.geolocation) {
// //         toast.error("Geolocation not supported");
// //         return;
// //     }
// //     const watchId = navigator.geolocation.watchPosition(
// //         (pos) => setAgentLoc([pos.coords.latitude, pos.coords.longitude]),
// //         (err) => console.error(err),
// //         { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
// //     );
// //     return () => navigator.geolocation.clearWatch(watchId);
// //   }, []);

// //   useEffect(() => { fetchTasks(); }, []);

// //   useEffect(() => {
// //     if (myTasks.length === 0 || !agentLoc) return;
// //     const broadcast = () => {
// //         myTasks.forEach(task => {
// //             fetch(`http://10.250.30.97:5000/api/donation/${task._id}/location`, {
// //                 method: "PUT",
// //                 headers: { "Content-Type": "application/json" },
// //                 body: JSON.stringify({ lat: agentLoc[0], lng: agentLoc[1] })
// //             }).catch(() => {});
// //         });
// //     };
// //     broadcast();
// //     const interval = setInterval(broadcast, 3000);
// //     return () => clearInterval(interval);
// //   }, [agentLoc, myTasks]);

// //   const fetchTasks = async () => {
// //     try {
// //         const resAvail = await fetch("http://10.250.30.97:5000/api/donations?status=searching_agent");
// //         setAvailableTasks(await resAvail.json());

// //         if (user?.id) {
// //             const resMy = await fetch(`http://10.250.30.97:5000/api/donations?agentId=${user.id}`);
// //             const dataMy = await resMy.json();
// //             setMyTasks(dataMy.filter((t: any) => t.status === "assigned" || t.status === "transit"));
// //         }
// //     } catch (err) { console.error("Sync Error", err); }
// //   };

// //   const handleAccept = async (id: string) => {
// //     // Determine sponsor for visual feedback
// //     const sponsorName = getSponsor(id);
    
// //     await fetch(`http://10.250.30.97:5000/api/donation/${id}/claim`, {
// //         method: "PUT",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify({ agentId: user?.id, agentName: user?.name })
// //     });
    
// //     // Custom Toast for Sponsorship
// //     toast.success(
// //         <div className="flex flex-col">
// //             <span className="font-bold">Trip Accepted!</span>
// //             <span className="text-xs opacity-90 flex items-center gap-1">
// //                 <Sparkles size={12} className="text-yellow-400" /> Sponsored by {sponsorName}
// //             </span>
// //         </div>
// //     );
    
// //     setActiveTab("routes");
// //     fetchTasks();
// //   };

// //   const handleAction = async (step: any) => {
// //     if (step.type === "pickup") {
// //         await fetch(`http://10.250.30.97:5000/api/donation/${step.task._id}/pickup`, { method: "PUT" });
// //         toast.success("Collected! Recalculating Sequence...");
// //     } else {
// //         await fetch(`http://10.250.30.97:5000/api/donation/${step.task._id}/deliver`, { method: "PUT" });
// //         toast.success("Safe Delivery Complete!");
// //     }
// //     fetchTasks();
// //   };

// //   const optimizeRoute = () => {
// //       if (!agentLoc || myTasks.length === 0) return [];
      
// //       const tasksWithTime = myTasks.map(t => ({ ...t, expiryMins: parseTimeToMins(t.expiry) }));
// //       let currentLoc = { lat: agentLoc[0], lng: agentLoc[1] };
      
// //       let unvisitedPickups = tasksWithTime.filter(t => t.status === "assigned");
// //       let trunk = tasksWithTime.filter(t => t.status === "transit");
      
// //       let steps = [];
// //       let currentTimeMins = 0; 
// //       const AVG_SPEED_KM_MIN = 0.5; 
// //       const STOP_TIME = 5; 
// //       let safety = 0; 
      
// //       while ((unvisitedPickups.length > 0 || trunk.length > 0) && safety < 100) {
// //           safety++;
// //           let bestStep = null;
// //           let isPickup = false;
// //           let stepIndex = -1;

// //           const isPickupValid = (pickupTask: any) => {
// //               const pLoc = pickupTask.location || { lat: 17.385, lng: 78.486 };
// //               const timeToP = (calcDist(currentLoc, pLoc) / AVG_SPEED_KM_MIN) + STOP_TIME;
// //               const simulatedTime = currentTimeMins + timeToP;

// //               for (let i = 0; i < trunk.length; i++) {
// //                   const dLoc = trunk[i].receiver?.location || { lat: 17.385, lng: 78.486 };
// //                   const timeToD = (calcDist(pLoc, dLoc) / AVG_SPEED_KM_MIN) + STOP_TIME;
// //                   if (simulatedTime + timeToD > trunk[i].expiryMins) return false; 
// //               }
// //               return true; 
// //           };

// //           const validPickups = unvisitedPickups.filter(p => isPickupValid(p));

// //           let criticalDropoff = null;
// //           let minTimeLeft = Infinity;
          
// //           trunk.forEach((t, i) => {
// //               const dLoc = t.receiver?.location || { lat: 17.385, lng: 78.486 };
// //               const travelTime = (calcDist(currentLoc, dLoc) / AVG_SPEED_KM_MIN) + STOP_TIME;
// //               const timeLeft = t.expiryMins - (currentTimeMins + travelTime);
              
// //               if (timeLeft < 30 && timeLeft < minTimeLeft) {
// //                   minTimeLeft = timeLeft;
// //                   criticalDropoff = { task: t, index: i };
// //               }
// //           });

// //           if (criticalDropoff) {
// //               bestStep = criticalDropoff.task;
// //               isPickup = false;
// //               stepIndex = criticalDropoff.index;
// //           } 
// //           else if (validPickups.length > 0) {
// //               let minDist = Infinity;
// //               validPickups.forEach((p) => {
// //                   const idx = unvisitedPickups.findIndex(up => up._id === p._id);
// //                   const dist = calcDist(currentLoc, p.location || { lat: 17.385, lng: 78.486 });
// //                   if (dist < minDist) { minDist = dist; bestStep = p; isPickup = true; stepIndex = idx; }
// //               });
// //           } 
// //           else if (trunk.length > 0) {
// //               let bestDropScore = Infinity;
// //               trunk.forEach((t, i) => {
// //                   const dLoc = t.receiver?.location || { lat: 17.385, lng: 78.486 };
// //                   const dist = calcDist(currentLoc, dLoc);
// //                   const travelTime = (dist / AVG_SPEED_KM_MIN) + STOP_TIME;
// //                   const timeLeft = t.expiryMins - (currentTimeMins + travelTime);
                  
// //                   let score = dist;
// //                   if (timeLeft < 60) score -= (60 - timeLeft) * 2; 
                  
// //                   if (score < bestDropScore) { bestDropScore = score; bestStep = t; isPickup = false; stepIndex = i; }
// //               });
// //           } else {
// //               let minDist = Infinity;
// //               unvisitedPickups.forEach((p, i) => {
// //                   const dist = calcDist(currentLoc, p.location || { lat: 17.385, lng: 78.486 });
// //                   if(dist < minDist) { minDist = dist; bestStep = p; isPickup = true; stepIndex = i; }
// //               });
// //           }

// //           if (!bestStep) break;

// //           if (isPickup) {
// //               const stepLoc = bestStep.location || { lat: 17.3850, lng: 78.4867 };
// //               steps.push({ id: `p_${bestStep._id}`, type: 'pickup', task: bestStep, location: stepLoc, urgent: false });
// //               unvisitedPickups.splice(stepIndex, 1);
// //               trunk.push(bestStep); 
// //               currentTimeMins += (calcDist(currentLoc, stepLoc) / AVG_SPEED_KM_MIN) + STOP_TIME; 
// //               currentLoc = stepLoc;
// //           } else {
// //               const recLoc = bestStep.receiver?.location || {lat: 17.385, lng: 78.486};
// //               const urgent = (bestStep.expiryMins - currentTimeMins) < 45;
// //               steps.push({ id: `d_${bestStep._id}`, type: 'dropoff', task: bestStep, location: recLoc, urgent: urgent });
// //               trunk.splice(stepIndex, 1); 
// //               currentTimeMins += (calcDist(currentLoc, recLoc) / AVG_SPEED_KM_MIN) + STOP_TIME;
// //               currentLoc = recLoc;
// //           }
// //       }
// //       return steps;
// //   };

// //   const routeSteps = optimizeRoute();
// //   const currentTarget = routeSteps.length > 0 ? routeSteps[0] : null;

// //   const openGoogleMaps = () => {
// //       if (!currentTarget || !agentLoc) return;
// //       const origin = `${agentLoc[0]},${agentLoc[1]}`;
// //       const destination = `${currentTarget.location.lat},${currentTarget.location.lng}`;
// //       window.open(`https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=driving`, "_blank");
// //   };

// //   const polylinePositions: [number, number][] = agentLoc 
// //       ? [agentLoc, ...routeSteps.map(s => [s.location.lat, s.location.lng] as [number, number])] 
// //       : [];

// //   if (!agentLoc) {
// //     return (
// //         <div className="min-h-screen flex items-center justify-center">
// //             <div className="text-center glass-card p-8 border border-emerald-500/20 max-w-sm mx-auto">
// //                 <Navigation className="w-12 h-12 mx-auto animate-pulse mb-4 text-emerald-500" />
// //                 <h2 className="text-xl font-bold text-white">Acquiring GPS...</h2>
// //                 <div className="mt-6 pt-6 border-t border-white/10">
// //                     <button 
// //                         onClick={() => { setAgentLoc([17.3850, 78.4867]); toast.success("Simulated GPS Activated!"); }}
// //                         className="w-full bg-primary/20 hover:bg-primary/40 text-primary border border-primary/50 px-4 py-2 rounded-lg text-sm font-bold transition-colors"
// //                     >
// //                         Simulate Location (Testing)
// //                     </button>
// //                 </div>
// //             </div>
// //         </div>
// //     );
// //   }

// //   return (
// //     <div className="min-h-screen pt-24 px-4 max-w-7xl mx-auto flex flex-col md:flex-row gap-6">
      
// //       {/* LEFT PANEL */}
// //       <div className="w-full md:w-1/3 space-y-6">
// //         <h1 className="text-2xl font-display font-bold">Agent <span className="gradient-text">Console</span></h1>

// //         <div className="glass-card p-1 flex">
// //             <button onClick={() => setActiveTab("requests")} className={`flex-1 flex justify-center items-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === "requests" ? "bg-primary text-black" : "text-muted-foreground hover:text-white"}`}>
// //                 <List className="w-4 h-4" /> Requests ({availableTasks.length})
// //             </button>
// //             <button onClick={() => setActiveTab("routes")} className={`flex-1 flex justify-center items-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === "routes" ? "bg-primary text-black" : "text-muted-foreground hover:text-white"}`}>
// //                 <MapIcon className="w-4 h-4" /> AI Route ({routeSteps.length})
// //             </button>
// //         </div>

// //         <AnimatePresence mode="wait">
// //             {activeTab === "requests" && (
// //                 <motion.div key="req" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-10}} className="space-y-3">
// //                     {availableTasks.length === 0 ? <p className="text-sm text-muted-foreground text-center p-4 glass-card">No new requests nearby.</p> : 
// //                     availableTasks.map(t => (
// //                         <div key={t._id} className="glass-card p-4 border-l-4 border-yellow-400">
// //                             <div className="flex justify-between items-start mb-3">
// //                                 <div>
// //                                     <p className="font-bold text-white text-lg">{t.foodType}</p>
// //                                     <p className="text-emerald-400 text-sm">{t.quantity}kg • Expires in {t.expiry}</p>
// //                                 </div>
// //                                 <button onClick={() => handleAccept(t._id)} className="btn-glow-solid px-4 py-2 text-xs">Add to Route</button>
// //                             </div>
// //                             <div className="flex items-center gap-1 text-xs text-muted-foreground">
// //                                 <MapPin className="w-3 h-3" /> Pickup: {t.location?.lat ? "Location Provided" : "Unknown"}
// //                             </div>
// //                         </div>
// //                     ))}
// //                 </motion.div>
// //             )}

// //             {activeTab === "routes" && (
// //                 <motion.div key="rt" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-10}} className="space-y-4">
// //                     {!currentTarget ? (
// //                         <div className="glass-card p-6 text-center text-muted-foreground">
// //                             <Truck className="w-12 h-12 mx-auto mb-3 opacity-20" />
// //                             No active tasks. Go to Requests to add to your queue.
// //                         </div>
// //                     ) : (
// //                         <>
// //                             {/* TARGET #1 - WITH SPONSOR BADGE */}
// //                             <div className={`glass-card p-0 border-l-4 relative overflow-hidden ${currentTarget.urgent ? 'border-red-500 bg-red-500/10' : 'border-emerald-500 bg-emerald-500/5'}`}>
                                
// //                                 {/* SPONSORSHIP BANNER */}
// //                                 <div className="absolute top-0 right-0 bg-gradient-to-l from-yellow-400 to-amber-500 text-black text-[10px] font-bold px-3 py-1 rounded-bl-xl shadow-md flex items-center gap-1 z-10">
// //                                     <HeartHandshake className="w-3 h-3" /> Sponsored by {getSponsor(currentTarget.task._id)}
// //                                 </div>

// //                                 <div className="p-6 pt-7">
// //                                     <h2 className={`text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-2 ${currentTarget.urgent ? 'text-red-500' : 'text-emerald-500'}`}>
// //                                         {currentTarget.urgent ? <><ShieldAlert className="w-4 h-4"/> Urgent Delivery Required</> : "Next Stop (AI Optimized)"}
// //                                     </h2>
// //                                     <h3 className="text-xl font-bold text-white mb-1">
// //                                         {currentTarget.type === 'pickup' ? "Pickup" : "Deliver"} {currentTarget.task.foodType}
// //                                     </h3>
// //                                     <p className="text-sm text-muted-foreground mb-4">
// //                                         {currentTarget.type === 'pickup' ? "From: " + (currentTarget.task.donor?.name || "Donor") : "To: " + (currentTarget.task.receiver?.name || "Receiver")}
// //                                     </p>

// //                                     <div className="grid grid-cols-2 gap-3">
// //                                         <button onClick={openGoogleMaps} className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-lg flex items-center justify-center gap-2 font-bold transition-colors">
// //                                             <Navigation className="w-4 h-4" /> Navigate
// //                                         </button>
                                        
// //                                         <button onClick={() => handleAction(currentTarget)} className={`w-full py-3 rounded-lg flex items-center justify-center gap-2 font-bold transition-colors text-black ${currentTarget.urgent ? 'bg-red-500 hover:bg-red-400' : 'bg-emerald-500 hover:bg-emerald-400'}`}>
// //                                             {currentTarget.type === 'pickup' ? <PackageCheck className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />} 
// //                                             {currentTarget.type === 'pickup' ? "Collected" : "Delivered"}
// //                                         </button>
// //                                     </div>
// //                                 </div>
// //                             </div>

// //                             {/* UPCOMING STEPS QUEUE */}
// //                             {routeSteps.length > 1 && (
// //                                 <div className="mt-4">
// //                                     <h4 className="text-xs font-bold text-muted-foreground uppercase mb-3">Planned Route</h4>
// //                                     <div className="space-y-2 relative before:absolute before:inset-0 before:ml-[15px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
// //                                         {routeSteps.slice(1).map((step, idx) => (
// //                                             <div key={step.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active glass-card p-3 rounded-xl opacity-70">
// //                                                 <div className="flex items-center gap-3">
// //                                                     <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${step.urgent ? 'bg-red-500/20 text-red-500' : (step.type === 'pickup' ? 'bg-[#00FFB2]/20 text-[#00FFB2]' : 'bg-blue-500/20 text-blue-400')}`}>
// //                                                         {idx + 2}
// //                                                     </div>
// //                                                     <div>
// //                                                         <p className="font-bold text-sm text-white flex items-center gap-2">
// //                                                             {step.type === 'pickup' ? "Pickup" : "Drop-off"} {step.task.foodType}
// //                                                             {step.urgent && <AlertTriangle className="w-3 h-3 text-red-500" />}
// //                                                         </p>
// //                                                     </div>
// //                                                 </div>
// //                                             </div>
// //                                         ))}
// //                                     </div>
// //                                 </div>
// //                             )}
// //                         </>
// //                     )}
// //                 </motion.div>
// //             )}
// //         </AnimatePresence>
// //       </div>

// //       {/* MAP PANEL */}
// //       <div className="w-full md:w-2/3 glass-card p-1 h-[600px] relative rounded-xl overflow-hidden">
// //         <MapContainer center={agentLoc} zoom={13} style={{ height: "100%", width: "100%" }}>
// //             <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
// //             <RecenterMap lat={agentLoc[0]} lng={agentLoc[1]} />

// //             <Marker position={agentLoc}><Popup>You (Live)</Popup></Marker>

// //             {activeTab === "requests" && availableTasks.map(t => t.location && (
// //                 <Marker key={t._id} position={[t.location.lat, t.location.lng]}>
// //                     <Popup>Pickup: {t.foodType}</Popup>
// //                 </Marker>
// //             ))}

// //             {activeTab === "routes" && routeSteps.map((step, idx) => (
// //                 <Marker key={step.id} position={[step.location.lat, step.location.lng]} icon={createNumberedIcon(idx + 1, step.type === 'pickup', step.urgent)}>
// //                     <Popup>{step.type === 'pickup' ? "Pickup" : "Deliver"}: {step.task.foodType}</Popup>
// //                 </Marker>
// //             ))}

// //             {activeTab === "routes" && routeSteps.length > 0 && (
// //                 <Polyline positions={polylinePositions} pathOptions={{ color: "#00FFB2", weight: 4, dashArray: "10,10" }} />
// //             )}
// //         </MapContainer>
        
// //         {currentTarget && activeTab === "routes" && (
// //             <button 
// //                 onClick={openGoogleMaps}
// //                 className="absolute bottom-6 right-6 z-[400] flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-full shadow-lg font-bold transition-transform hover:scale-105 active:scale-95 group"
// //             >
// //                 <MapIcon className="w-5 h-5" />
// //                 <span>Open Next Stop in Maps</span>
// //                 <ExternalLink className="w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform" />
// //             </button>
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // export default Volunteer;




































// // // import { useState, useEffect } from "react";
// // // import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet";
// // // import { Truck, MapPin, Navigation, PackageCheck, CheckCircle2, ExternalLink, List, Map as MapIcon, AlertTriangle, ShieldAlert } from "lucide-react";
// // // import { useAuth } from "@/context/AuthContext";
// // // import { toast } from "sonner";
// // // import { motion, AnimatePresence } from "framer-motion";
// // // import "leaflet/dist/leaflet.css";
// // // import L from 'leaflet';
// // // import icon from 'leaflet/dist/images/marker-icon.png';
// // // import iconShadow from 'leaflet/dist/images/marker-shadow.png';

// // // const DefaultIcon = L.icon({
// // //   iconUrl: icon, shadowUrl: iconShadow,
// // //   iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34]
// // // });
// // // L.Marker.prototype.options.icon = DefaultIcon;

// // // // --- MATH & UTILITY HELPERS ---
// // // const calcDist = (loc1: {lat: number, lng: number}, loc2: {lat: number, lng: number}) => {
// // //     if (!loc1 || !loc2) return 999;
// // //     const R = 6371; 
// // //     const dLat = (loc2.lat - loc1.lat) * Math.PI / 180;
// // //     const dLon = (loc2.lng - loc1.lng) * Math.PI / 180;
// // //     const a = Math.sin(dLat/2) * Math.sin(dLat/2) + Math.cos(loc1.lat * Math.PI / 180) * Math.cos(loc2.lat * Math.PI / 180) * Math.sin(dLon/2) * Math.sin(dLon/2);
// // //     return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
// // // };

// // // // Smart Time Parser (Fixes the "5 mins" bug)
// // // const parseTimeToMins = (timeStr: string) => {
// // //     if(!timeStr) return 240; 
// // //     const str = timeStr.toLowerCase();
// // //     const val = parseFloat(str);
// // //     if (isNaN(val)) return 240;
    
// // //     if (str.includes('min')) return val; 
// // //     if (str.includes('hour') || str.includes('hr')) return val * 60;
    
// // //     // Assumes Hours if just a small number is typed
// // //     return val <= 48 ? val * 60 : val; 
// // // };

// // // const createNumberedIcon = (num: number, isPickup: boolean, isUrgent: boolean = false) => {
// // //     const color = isUrgent ? '#EF4444' : (isPickup ? '#00FFB2' : '#3B82F6'); 
// // //     return L.divIcon({
// // //         className: 'custom-div-icon',
// // //         html: `<div style="background-color: ${color}; color: ${isPickup && !isUrgent ? 'black' : 'white'}; width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; border: 2px solid white; box-shadow: 0 0 8px rgba(0,0,0,0.5);">${num}</div>`,
// // //         iconSize: [28, 28],
// // //         iconAnchor: [14, 14]
// // //     });
// // // };

// // // const RecenterMap = ({ lat, lng }: { lat: number, lng: number }) => {
// // //   const map = useMap();
// // //   useEffect(() => { map.setView([lat, lng], map.getZoom()); }, [lat, lng, map]);
// // //   return null;
// // // };

// // // const Volunteer = () => {
// // //   const { user } = useAuth();
// // //   const [activeTab, setActiveTab] = useState<"requests" | "routes">("requests");
// // //   const [availableTasks, setAvailableTasks] = useState<any[]>([]); 
// // //   const [myTasks, setMyTasks] = useState<any[]>([]); 
// // //   const [agentLoc, setAgentLoc] = useState<[number, number] | null>(null);

// // //   useEffect(() => {
// // //     if (!navigator.geolocation) {
// // //         toast.error("Geolocation not supported");
// // //         return;
// // //     }
// // //     const watchId = navigator.geolocation.watchPosition(
// // //         (pos) => setAgentLoc([pos.coords.latitude, pos.coords.longitude]),
// // //         (err) => console.error(err),
// // //         { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
// // //     );
// // //     return () => navigator.geolocation.clearWatch(watchId);
// // //   }, []);

// // //   useEffect(() => { fetchTasks(); }, []);

// // //   useEffect(() => {
// // //     if (myTasks.length === 0 || !agentLoc) return;
// // //     const broadcast = () => {
// // //         myTasks.forEach(task => {
// // //             fetch(`http://192.168.1.2:5000/api/donation/${task._id}/location`, {
// // //                 method: "PUT",
// // //                 headers: { "Content-Type": "application/json" },
// // //                 body: JSON.stringify({ lat: agentLoc[0], lng: agentLoc[1] })
// // //             }).catch(() => {});
// // //         });
// // //     };
// // //     broadcast();
// // //     const interval = setInterval(broadcast, 3000);
// // //     return () => clearInterval(interval);
// // //   }, [agentLoc, myTasks]);

// // //   const fetchTasks = async () => {
// // //     try {
// // //         const resAvail = await fetch("http://192.168.1.2:5000/api/donations?status=searching_agent");
// // //         setAvailableTasks(await resAvail.json());

// // //         if (user?.id || (user as any)?._id) {
// // //             const userId = user?.id || (user as any)?._id;
// // //             const resMy = await fetch(`http://192.168.1.2:5000/api/donations?agentId=${userId}`);
// // //             const dataMy = await resMy.json();
// // //             setMyTasks(dataMy.filter((t: any) => t.status === "assigned" || t.status === "transit"));
// // //         }
// // //     } catch (err) { console.error("Sync Error", err); }
// // //   };

// // //   const handleAccept = async (id: string) => {
// // //     const userId = user?.id || (user as any)?._id;
// // //     await fetch(`http://192.168.1.2:5000/api/donation/${id}/claim`, {
// // //         method: "PUT",
// // //         headers: { "Content-Type": "application/json" },
// // //         body: JSON.stringify({ agentId: userId, agentName: user?.name || "Agent" })
// // //     });
// // //     toast.success("Task Added! AI Batching Route...");
// // //     setActiveTab("routes");
// // //     fetchTasks();
// // //   };

// // //   const handleAction = async (step: any) => {
// // //     if (step.type === "pickup") {
// // //         await fetch(`http://192.168.1.2:5000/api/donation/${step.task._id}/pickup`, { method: "PUT" });
// // //         toast.success("Collected! Proceeding to next stop.");
// // //     } else {
// // //         await fetch(`http://192.168.1.2:5000/api/donation/${step.task._id}/deliver`, { method: "PUT" });
// // //         toast.success("Delivery Complete!");
// // //     }
// // //     fetchTasks();
// // //   };

// // //   // ========================================================================
// // //   // MASTER AI: STRICT BATCHING STATE MACHINE + VRPTW
// // //   // ========================================================================
// // //   const optimizeRoute = () => {
// // //       if (!agentLoc || myTasks.length === 0) return [];
      
// // //       const tasksWithTime = myTasks.map(t => ({ ...t, expiryMins: parseTimeToMins(t.expiry) }));
// // //       let currentLoc = { lat: agentLoc[0], lng: agentLoc[1] };
      
// // //       let unvisitedPickups = tasksWithTime.filter(t => t.status === "assigned");
// // //       let trunk = tasksWithTime.filter(t => t.status === "transit");
      
// // //       let steps = [];
// // //       let currentTimeMins = 0; 
// // //       const AVG_SPEED_KM_MIN = 0.5; // ~30 km/h city driving
// // //       const STOP_TIME = 5; 
// // //       let safety = 0; 
      
// // //       while ((unvisitedPickups.length > 0 || trunk.length > 0) && safety < 100) {
// // //           safety++;
// // //           let bestStep = null;
// // //           let bestScore = Infinity;
// // //           let isPickup = false;
// // //           let stepIndex = -1;
// // //           let isEmergency = false;

// // //           // -------------------------------------------------------------
// // //           // 1. EVALUATE ALL PICKUPS
// // //           // -------------------------------------------------------------
// // //           unvisitedPickups.forEach((p, i) => {
// // //               const pLoc = p.location || p.donor?.location || { lat: 17.385, lng: 78.486 };
// // //               const distToP = calcDist(currentLoc, pLoc);
// // //               const timeToP = (distToP / AVG_SPEED_KM_MIN) + STOP_TIME;

// // //               // SPOILAGE HARD CONSTRAINT (VRPTW)
// // //               let violatesSpoilage = false;
// // //               for (let drop of trunk) {
// // //                   const dLoc = drop.receiver?.location || drop.location || { lat: 17.385, lng: 78.486 };
// // //                   const timeFromPtoD = (calcDist(pLoc, dLoc) / AVG_SPEED_KM_MIN) + STOP_TIME;
// // //                   // If taking this detour rots trunk food, reject the pickup immediately!
// // //                   if (currentTimeMins + timeToP + timeFromPtoD > drop.expiryMins - 15) violatesSpoilage = true;
// // //               }
// // //               if (violatesSpoilage) return; 

// // //               let score = distToP;

// // //               // *** BATCHING MAGIC ***
// // //               if (trunk.length < 3) {
// // //                   score -= 50; // Massively prefer picking up more food!
// // //               } else {
// // //                   score += 50; // Trunk full! Penalize more pickups.
// // //               }

// // //               // DBSCAN Cluster Bonus (Group nearby pickups)
// // //               let nearbyCount = 0;
// // //               unvisitedPickups.forEach(otherP => {
// // //                   if (otherP._id !== p._id && calcDist(pLoc, otherP.location || pLoc) < 2.0) nearbyCount++;
// // //               });
// // //               score -= (nearbyCount * 5.0); 

// // //               if (score < bestScore) { bestScore = score; bestStep = p; isPickup = true; stepIndex = i; isEmergency = false; }
// // //           });

// // //           // -------------------------------------------------------------
// // //           // 2. EVALUATE ALL DROP-OFFS
// // //           // -------------------------------------------------------------
// // //           trunk.forEach((d, i) => {
// // //               const dLoc = d.receiver?.location || d.location || { lat: 17.385, lng: 78.486 };
// // //               const distToD = calcDist(currentLoc, dLoc);
// // //               const travelTime = (distToD / AVG_SPEED_KM_MIN) + STOP_TIME;
// // //               const timeLeft = d.expiryMins - (currentTimeMins + travelTime);
              
// // //               let score = distToD;
// // //               let urgent = false;

// // //               // URGENCY OVERRIDE
// // //               if (timeLeft < 45) {
// // //                   score -= 1000; // Red Alert: MUST DROP OFF NOW
// // //                   urgent = true;
// // //               } else if (trunk.length >= 3) {
// // //                   score -= 50; // TRUNK FULL: Massively prefer dropping off
// // //               } else {
// // //                   // *** BATCHING MAGIC: PREVENT PREMATURE DELIVERY ***
// // //                   if (distToD < 1.5) {
// // //                       score -= 10; // Drop it off ONLY if it is extremely close to our path
// // //                   } else {
// // //                       score += 50; // Otherwise, severely penalize early delivery to force batching!
// // //                   }
// // //               }

// // //               if (score < bestScore) { bestScore = score; bestStep = d; isPickup = false; stepIndex = i; isEmergency = urgent; }
// // //           });

// // //           // -------------------------------------------------------------
// // //           // 3. FALLBACK
// // //           // -------------------------------------------------------------
// // //           if (!bestStep && trunk.length > 0) {
// // //               trunk.sort((a,b) => a.expiryMins - b.expiryMins);
// // //               bestStep = trunk[0];
// // //               isPickup = false;
// // //               stepIndex = 0;
// // //               isEmergency = true;
// // //           } else if (!bestStep) {
// // //               break; 
// // //           }

// // //           // -------------------------------------------------------------
// // //           // 4. LOCK IN DECISION & ADVANCE SIMULATION
// // //           // -------------------------------------------------------------
// // //           if (isPickup) {
// // //               const stepLoc = bestStep.location || bestStep.donor?.location || { lat: 17.3850, lng: 78.4867 };
// // //               steps.push({ id: `p_${bestStep._id}`, type: 'pickup', task: bestStep, location: stepLoc, urgent: isEmergency });
// // //               unvisitedPickups.splice(stepIndex, 1);
// // //               trunk.push(bestStep); 
// // //               currentTimeMins += (calcDist(currentLoc, stepLoc) / AVG_SPEED_KM_MIN) + STOP_TIME; 
// // //               currentLoc = stepLoc;
// // //           } else {
// // //               const recLoc = bestStep.receiver?.location || bestStep.location || {lat: 17.385, lng: 78.486};
// // //               steps.push({ id: `d_${bestStep._id}`, type: 'dropoff', task: bestStep, location: recLoc, urgent: isEmergency });
// // //               trunk.splice(stepIndex, 1); 
// // //               currentTimeMins += (calcDist(currentLoc, recLoc) / AVG_SPEED_KM_MIN) + STOP_TIME;
// // //               currentLoc = recLoc;
// // //           }
// // //       }
// // //       return steps;
// // //   };
// // //   // ========================================================================

// // //   const routeSteps = optimizeRoute();
// // //   const currentTarget = routeSteps.length > 0 ? routeSteps[0] : null;

// // //   const openGoogleMaps = () => {
// // //       if (!currentTarget || !agentLoc) return;
// // //       const origin = `${agentLoc[0]},${agentLoc[1]}`;
// // //       const destination = `${currentTarget.location.lat},${currentTarget.location.lng}`;
// // //       window.open(`https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=driving`, "_blank");
// // //   };

// // //   const polylinePositions: [number, number][] = agentLoc 
// // //       ? [agentLoc, ...routeSteps.map(s => [s.location.lat, s.location.lng] as [number, number])] 
// // //       : [];

// // //   if (!agentLoc) {
// // //     return (
// // //         <div className="min-h-screen flex items-center justify-center">
// // //             <div className="text-center glass-card p-8 border border-emerald-500/20 max-w-sm mx-auto">
// // //                 <Navigation className="w-12 h-12 mx-auto animate-pulse mb-4 text-emerald-500" />
// // //                 <h2 className="text-xl font-bold text-white">Acquiring GPS...</h2>
// // //                 <div className="mt-6 pt-6 border-t border-white/10">
// // //                     <button 
// // //                         onClick={() => { setAgentLoc([17.3850, 78.4867]); toast.success("Simulated GPS Activated!"); }}
// // //                         className="w-full bg-primary/20 hover:bg-primary/40 text-primary border border-primary/50 px-4 py-2 rounded-lg text-sm font-bold transition-colors"
// // //                     >
// // //                         Simulate Location (Testing)
// // //                     </button>
// // //                 </div>
// // //             </div>
// // //         </div>
// // //     );
// // //   }

// // //   return (
// // //     <div className="min-h-screen pt-24 px-4 max-w-7xl mx-auto flex flex-col md:flex-row gap-6">
      
// // //       {/* LEFT PANEL */}
// // //       <div className="w-full md:w-1/3 space-y-6">
// // //         <h1 className="text-2xl font-display font-bold">Agent <span className="gradient-text">Console</span></h1>

// // //         <div className="glass-card p-1 flex">
// // //             <button onClick={() => setActiveTab("requests")} className={`flex-1 flex justify-center items-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === "requests" ? "bg-primary text-black" : "text-muted-foreground hover:text-white"}`}>
// // //                 <List className="w-4 h-4" /> Requests ({availableTasks.length})
// // //             </button>
// // //             <button onClick={() => setActiveTab("routes")} className={`flex-1 flex justify-center items-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === "routes" ? "bg-primary text-black" : "text-muted-foreground hover:text-white"}`}>
// // //                 <MapIcon className="w-4 h-4" /> AI Route ({routeSteps.length})
// // //             </button>
// // //         </div>

// // //         <AnimatePresence mode="wait">
// // //             {activeTab === "requests" && (
// // //                 <motion.div key="req" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-10}} className="space-y-3">
// // //                     {availableTasks.length === 0 ? <p className="text-sm text-muted-foreground text-center p-4 glass-card">No new requests nearby.</p> : 
// // //                     availableTasks.map(t => (
// // //                         <div key={t._id} className="glass-card p-4 border-l-4 border-yellow-400">
// // //                             <div className="flex justify-between items-start mb-3">
// // //                                 <div>
// // //                                     <p className="font-bold text-white text-lg">{t.foodType}</p>
// // //                                     <p className="text-emerald-400 text-sm">{t.quantity}kg • Expires in {t.expiry}</p>
// // //                                 </div>
// // //                                 <button onClick={() => handleAccept(t._id)} className="btn-glow-solid px-4 py-2 text-xs">Add to Route</button>
// // //                             </div>
// // //                             <div className="flex items-center gap-1 text-xs text-muted-foreground">
// // //                                 <MapPin className="w-3 h-3" /> Pickup: {t.location?.lat ? "Location Provided" : "Unknown"}
// // //                             </div>
// // //                         </div>
// // //                     ))}
// // //                 </motion.div>
// // //             )}

// // //             {activeTab === "routes" && (
// // //                 <motion.div key="rt" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-10}} className="space-y-4">
// // //                     {!currentTarget ? (
// // //                         <div className="glass-card p-6 text-center text-muted-foreground">
// // //                             <Truck className="w-12 h-12 mx-auto mb-3 opacity-20" />
// // //                             No active tasks. Go to Requests to add to your queue.
// // //                         </div>
// // //                     ) : (
// // //                         <>
// // //                             {/* TARGET #1 */}
// // //                             <div className={`glass-card p-6 border-l-4 relative overflow-hidden ${currentTarget.urgent ? 'border-red-500 bg-red-500/10' : 'border-emerald-500 bg-emerald-500/5'}`}>
// // //                                 <h2 className={`text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-2 ${currentTarget.urgent ? 'text-red-500' : 'text-emerald-500'}`}>
// // //                                     {currentTarget.urgent ? <><ShieldAlert className="w-4 h-4"/> Urgent Delivery Required</> : "Next Stop (AI Batched)"}
// // //                                 </h2>
// // //                                 <h3 className="text-xl font-bold text-white mb-1">
// // //                                     {currentTarget.type === 'pickup' ? "Pickup" : "Deliver"} {currentTarget.task.foodType}
// // //                                 </h3>
// // //                                 <p className="text-sm text-muted-foreground mb-4">
// // //                                     {currentTarget.type === 'pickup' ? "From: " + (currentTarget.task.donor?.name || "Donor") : "To: " + (currentTarget.task.receiver?.name || "Receiver")}
// // //                                 </p>

// // //                                 <div className="grid grid-cols-2 gap-3">
// // //                                     <button onClick={openGoogleMaps} className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-lg flex items-center justify-center gap-2 font-bold transition-colors">
// // //                                         <Navigation className="w-4 h-4" /> Navigate
// // //                                     </button>
                                    
// // //                                     <button onClick={() => handleAction(currentTarget)} className={`w-full py-3 rounded-lg flex items-center justify-center gap-2 font-bold transition-colors text-black ${currentTarget.urgent ? 'bg-red-500 hover:bg-red-400' : 'bg-emerald-500 hover:bg-emerald-400'}`}>
// // //                                         {currentTarget.type === 'pickup' ? <PackageCheck className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />} 
// // //                                         {currentTarget.type === 'pickup' ? "Collected" : "Delivered"}
// // //                                     </button>
// // //                                 </div>
// // //                             </div>

// // //                             {/* UPCOMING STEPS QUEUE */}
// // //                             {routeSteps.length > 1 && (
// // //                                 <div className="mt-4">
// // //                                     <h4 className="text-xs font-bold text-muted-foreground uppercase mb-3">Planned Route</h4>
// // //                                     <div className="space-y-2 relative before:absolute before:inset-0 before:ml-[15px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
// // //                                         {routeSteps.slice(1).map((step, idx) => (
// // //                                             <div key={step.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active glass-card p-3 rounded-xl opacity-70">
// // //                                                 <div className="flex items-center gap-3">
// // //                                                     <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${step.urgent ? 'bg-red-500/20 text-red-500' : (step.type === 'pickup' ? 'bg-[#00FFB2]/20 text-[#00FFB2]' : 'bg-blue-500/20 text-blue-400')}`}>
// // //                                                         {idx + 2}
// // //                                                     </div>
// // //                                                     <div>
// // //                                                         <p className="font-bold text-sm text-white flex items-center gap-2">
// // //                                                             {step.type === 'pickup' ? "Pickup" : "Drop-off"} {step.task.foodType}
// // //                                                             {step.urgent && <AlertTriangle className="w-3 h-3 text-red-500" />}
// // //                                                         </p>
// // //                                                     </div>
// // //                                                 </div>
// // //                                             </div>
// // //                                         ))}
// // //                                     </div>
// // //                                 </div>
// // //                             )}
// // //                         </>
// // //                     )}
// // //                 </motion.div>
// // //             )}
// // //         </AnimatePresence>
// // //       </div>

// // //       {/* MAP PANEL */}
// // //       <div className="w-full md:w-2/3 glass-card p-1 h-[600px] relative rounded-xl overflow-hidden">
// // //         <MapContainer center={agentLoc} zoom={13} style={{ height: "100%", width: "100%" }}>
// // //             <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
// // //             <RecenterMap lat={agentLoc[0]} lng={agentLoc[1]} />

// // //             <Marker position={agentLoc}><Popup>You (Live)</Popup></Marker>

// // //             {activeTab === "requests" && availableTasks.map(t => t.location && (
// // //                 <Marker key={t._id} position={[t.location.lat, t.location.lng]}>
// // //                     <Popup>Pickup: {t.foodType}</Popup>
// // //                 </Marker>
// // //             ))}

// // //             {activeTab === "routes" && routeSteps.map((step, idx) => (
// // //                 <Marker key={step.id} position={[step.location.lat, step.location.lng]} icon={createNumberedIcon(idx + 1, step.type === 'pickup', step.urgent)}>
// // //                     <Popup>{step.type === 'pickup' ? "Pickup" : "Deliver"}: {step.task.foodType}</Popup>
// // //                 </Marker>
// // //             ))}

// // //             {activeTab === "routes" && routeSteps.length > 0 && (
// // //                 <Polyline positions={polylinePositions} pathOptions={{ color: "#00FFB2", weight: 4, dashArray: "10,10" }} />
// // //             )}
// // //         </MapContainer>
        
// // //         {currentTarget && activeTab === "routes" && (
// // //             <button 
// // //                 onClick={openGoogleMaps}
// // //                 className="absolute bottom-6 right-6 z-[400] flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-full shadow-lg font-bold transition-transform hover:scale-105 active:scale-95 group"
// // //             >
// // //                 <MapIcon className="w-5 h-5" />
// // //                 <span>Open Next Stop in Maps</span>
// // //                 <ExternalLink className="w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform" />
// // //             </button>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Volunteer;





// import { useState, useEffect } from "react";
// import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet";
// import { Truck, MapPin, Navigation, PackageCheck, CheckCircle2, ExternalLink, List, Map as MapIcon, AlertTriangle, ShieldAlert, HeartHandshake, Sparkles, ScanLine, X } from "lucide-react";
// import { useAuth } from "@/context/AuthContext";
// import { toast } from "sonner";
// import { motion, AnimatePresence } from "framer-motion";
// import { QrReader } from "react-qr-reader"; // 📦 npm install react-qr-reader --legacy-peer-deps
// import "leaflet/dist/leaflet.css";
// import L from 'leaflet';
// import icon from 'leaflet/dist/images/marker-icon.png';
// import iconShadow from 'leaflet/dist/images/marker-shadow.png';

// // --- CONFIG ---
// const API_URL = "http://10.250.30.97:5000"; // Ensure this matches your backend IP

// const DefaultIcon = L.icon({
//   iconUrl: icon, shadowUrl: iconShadow,
//   iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34]
// });
// L.Marker.prototype.options.icon = DefaultIcon;

// // --- MOCK SPONSORS ---
// const SPONSORS = [
//     "Google CSR", "Tech Mahindra Foundation", "Amazon Care", 
//     "Zomato Feeding India", "Swiggy Genie", "Tata Trusts", "Local Lions Club"
// ];

// const getSponsor = (id: string) => {
//     if (!id) return SPONSORS[0];
//     const index = id.charCodeAt(id.length - 1) % SPONSORS.length;
//     return SPONSORS[index];
// };

// // --- HELPERS ---
// const calcDist = (loc1: {lat: number, lng: number}, loc2: {lat: number, lng: number}) => {
//     if (!loc1 || !loc2) return 999;
//     const R = 6371; 
//     const dLat = (loc2.lat - loc1.lat) * Math.PI / 180;
//     const dLon = (loc2.lng - loc1.lng) * Math.PI / 180;
//     const a = Math.sin(dLat/2) * Math.sin(dLat/2) + Math.cos(loc1.lat * Math.PI / 180) * Math.cos(loc2.lat * Math.PI / 180) * Math.sin(dLon/2) * Math.sin(dLon/2);
//     return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
// };

// const parseTimeToMins = (timeStr: string) => {
//     if(!timeStr) return 120; 
//     const str = timeStr.toLowerCase();
//     const val = parseFloat(str);
//     if (isNaN(val)) return 120;
//     if (str.includes('hour') || str.includes('hr')) return val * 60;
//     return val; 
// };

// const createNumberedIcon = (num: number, isPickup: boolean, isUrgent: boolean = false) => {
//     const color = isUrgent ? '#EF4444' : (isPickup ? '#00FFB2' : '#3B82F6'); 
//     return L.divIcon({
//         className: 'custom-div-icon',
//         html: `<div style="background-color: ${color}; color: ${isPickup && !isUrgent ? 'black' : 'white'}; width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; border: 2px solid white; box-shadow: 0 0 8px rgba(0,0,0,0.5);">${num}</div>`,
//         iconSize: [28, 28],
//         iconAnchor: [14, 14]
//     });
// };

// const RecenterMap = ({ lat, lng }: { lat: number, lng: number }) => {
//   const map = useMap();
//   useEffect(() => { map.setView([lat, lng], map.getZoom()); }, [lat, lng, map]);
//   return null;
// };

// const Volunteer = () => {
//   const { user } = useAuth();
//   const [activeTab, setActiveTab] = useState<"requests" | "routes">("requests");
//   const [availableTasks, setAvailableTasks] = useState<any[]>([]); 
//   const [myTasks, setMyTasks] = useState<any[]>([]); 
//   const [agentLoc, setAgentLoc] = useState<[number, number] | null>(null);
  
//   // --- SCANNER STATE ---
//   const [scanningStep, setScanningStep] = useState<any | null>(null);
//   const [manualOtp, setManualOtp] = useState("");

//   useEffect(() => {
//     if (!navigator.geolocation) {
//         toast.error("Geolocation not supported");
//         return;
//     }
//     const watchId = navigator.geolocation.watchPosition(
//         (pos) => setAgentLoc([pos.coords.latitude, pos.coords.longitude]),
//         (err) => console.error(err),
//         { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
//     );
//     return () => navigator.geolocation.clearWatch(watchId);
//   }, []);

//   useEffect(() => { fetchTasks(); }, []);

//   // Broadcast Location
//   useEffect(() => {
//     if (myTasks.length === 0 || !agentLoc) return;
//     const broadcast = () => {
//         myTasks.forEach(task => {
//             fetch(`${API_URL}/api/donation/${task._id}/location`, {
//                 method: "PUT",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify({ lat: agentLoc[0], lng: agentLoc[1] })
//             }).catch(() => {});
//         });
//     };
//     broadcast();
//     const interval = setInterval(broadcast, 3000);
//     return () => clearInterval(interval);
//   }, [agentLoc, myTasks]);

//   const fetchTasks = async () => {
//     try {
//         const resAvail = await fetch(`${API_URL}/api/donations?status=searching_agent`);
//         setAvailableTasks(await resAvail.json());

//         if (user?.id) {
//             const resMy = await fetch(`${API_URL}/api/donations?agentId=${user.id}`);
//             const dataMy = await resMy.json();
//             setMyTasks(dataMy.filter((t: any) => t.status === "assigned" || t.status === "transit"));
//         }
//     } catch (err) { console.error("Sync Error", err); }
//   };

//   const handleAccept = async (id: string) => {
//     const sponsorName = getSponsor(id);
//     await fetch(`${API_URL}/api/donation/${id}/claim`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ agentId: user?.id, agentName: user?.name })
//     });
    
//     toast.success(
//         <div className="flex flex-col">
//             <span className="font-bold">Trip Accepted!</span>
//             <span className="text-xs opacity-90 flex items-center gap-1">
//                 <Sparkles size={12} className="text-yellow-400" /> Sponsored by {sponsorName}
//             </span>
//         </div>
//     );
    
//     setActiveTab("routes");
//     fetchTasks();
//   };

//   // --- 📷 QR VERIFICATION LOGIC ---
//   const initiateVerification = (step: any) => {
//       setScanningStep(step);
//       setManualOtp("");
//   };

//   const handleScanResult = async (result: any, error: any) => {
//       if (result) {
//           const code = result?.text || result;
//           await submitVerification(code);
//       }
//   };

//   const submitVerification = async (otp: string) => {
//       if (!scanningStep) return;
//       const endpoint = scanningStep.type === "pickup" ? "pickup" : "deliver";
      
//       try {
//           const res = await fetch(`${API_URL}/api/donation/${scanningStep.task._id}/${endpoint}`, { 
//               method: "PUT",
//               headers: { "Content-Type": "application/json" },
//               body: JSON.stringify({ otp: otp }) 
//           });

//           const data = await res.json();

//           if (res.ok) {
//               toast.success(`✅ Verified! ${data.message}`);
//               setScanningStep(null); // Close Scanner
//               fetchTasks(); // Refresh List
//           } else {
//               toast.error(`❌ INVALID QR: ${data.error}`);
//           }
//       } catch (err) {
//           toast.error("Network error during verification");
//       }
//   };

//   // --- ADVANCED ROUTING ALGORITHM (Preserved) ---
//   const optimizeRoute = () => {
//       if (!agentLoc || myTasks.length === 0) return [];
      
//       const tasksWithTime = myTasks.map(t => ({ ...t, expiryMins: parseTimeToMins(t.expiry) }));
//       let currentLoc = { lat: agentLoc[0], lng: agentLoc[1] };
      
//       let unvisitedPickups = tasksWithTime.filter(t => t.status === "assigned");
//       let trunk = tasksWithTime.filter(t => t.status === "transit");
      
//       let steps = [];
//       let currentTimeMins = 0; 
//       const AVG_SPEED_KM_MIN = 0.5; 
//       const STOP_TIME = 5; 
//       let safety = 0; 
      
//       while ((unvisitedPickups.length > 0 || trunk.length > 0) && safety < 100) {
//           safety++;
//           let bestStep = null;
//           let isPickup = false;
//           let stepIndex = -1;

//           // 1. HARD SPOILAGE CONSTRAINT
//           const isPickupValid = (pickupTask: any) => {
//               const pLoc = pickupTask.location || { lat: 17.385, lng: 78.486 };
//               const timeToP = (calcDist(currentLoc, pLoc) / AVG_SPEED_KM_MIN) + STOP_TIME;
//               const simulatedTime = currentTimeMins + timeToP;

//               for (let i = 0; i < trunk.length; i++) {
//                   const dLoc = trunk[i].receiver?.location || { lat: 17.385, lng: 78.486 };
//                   const timeToD = (calcDist(pLoc, dLoc) / AVG_SPEED_KM_MIN) + STOP_TIME;
//                   if (simulatedTime + timeToD > trunk[i].expiryMins) return false; 
//               }
//               return true; 
//           };

//           const validPickups = unvisitedPickups.filter(p => isPickupValid(p));

//           // 2. CHECK TRUNK EXPIRY
//           let criticalDropoff = null;
//           let minTimeLeft = Infinity;
//           trunk.forEach((t, i) => {
//               const dLoc = t.receiver?.location || { lat: 17.385, lng: 78.486 };
//               const travelTime = (calcDist(currentLoc, dLoc) / AVG_SPEED_KM_MIN) + STOP_TIME;
//               const timeLeft = t.expiryMins - (currentTimeMins + travelTime);
              
//               if (timeLeft < 30 && timeLeft < minTimeLeft) {
//                   minTimeLeft = timeLeft;
//                   criticalDropoff = { task: t, index: i };
//               }
//           });

//           // 3. DECISION LOGIC
//           if (criticalDropoff) {
//               bestStep = criticalDropoff.task;
//               isPickup = false;
//               stepIndex = criticalDropoff.index;
//           } 
//           else if (validPickups.length > 0) {
//               let minDist = Infinity;
//               validPickups.forEach((p) => {
//                   const idx = unvisitedPickups.findIndex(up => up._id === p._id);
//                   const dist = calcDist(currentLoc, p.location || { lat: 17.385, lng: 78.486 });
//                   if (dist < minDist) { minDist = dist; bestStep = p; isPickup = true; stepIndex = idx; }
//               });
//           } 
//           else if (trunk.length > 0) {
//               let bestDropScore = Infinity;
//               trunk.forEach((t, i) => {
//                   const dLoc = t.receiver?.location || { lat: 17.385, lng: 78.486 };
//                   const dist = calcDist(currentLoc, dLoc);
//                   const travelTime = (dist / AVG_SPEED_KM_MIN) + STOP_TIME;
//                   const timeLeft = t.expiryMins - (currentTimeMins + travelTime);
                  
//                   let score = dist;
//                   if (timeLeft < 60) score -= (60 - timeLeft) * 2; 
                  
//                   if (score < bestDropScore) { bestDropScore = score; bestStep = t; isPickup = false; stepIndex = i; }
//               });
//           } else {
//               // Failsafe
//               let minDist = Infinity;
//               unvisitedPickups.forEach((p, i) => {
//                   const dist = calcDist(currentLoc, p.location || { lat: 17.385, lng: 78.486 });
//                   if(dist < minDist) { minDist = dist; bestStep = p; isPickup = true; stepIndex = i; }
//               });
//           }

//           if (!bestStep) break;

//           if (isPickup) {
//               const stepLoc = bestStep.location || { lat: 17.3850, lng: 78.4867 };
//               steps.push({ id: `p_${bestStep._id}`, type: 'pickup', task: bestStep, location: stepLoc, urgent: false });
//               unvisitedPickups.splice(stepIndex, 1);
//               trunk.push(bestStep); 
//               currentTimeMins += (calcDist(currentLoc, stepLoc) / AVG_SPEED_KM_MIN) + STOP_TIME; 
//               currentLoc = stepLoc;
//           } else {
//               const recLoc = bestStep.receiver?.location || {lat: 17.385, lng: 78.486};
//               const urgent = (bestStep.expiryMins - currentTimeMins) < 45;
//               steps.push({ id: `d_${bestStep._id}`, type: 'dropoff', task: bestStep, location: recLoc, urgent: urgent });
//               trunk.splice(stepIndex, 1); 
//               currentTimeMins += (calcDist(currentLoc, recLoc) / AVG_SPEED_KM_MIN) + STOP_TIME;
//               currentLoc = recLoc;
//           }
//       }
//       return steps;
//   };

//   const routeSteps = optimizeRoute();
//   const currentTarget = routeSteps.length > 0 ? routeSteps[0] : null;

//   const openGoogleMaps = () => {
//       if (!currentTarget || !agentLoc) return;
//       const origin = `${agentLoc[0]},${agentLoc[1]}`;
//       const destination = `${currentTarget.location.lat},${currentTarget.location.lng}`;
//       window.open(`https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=driving`, "_blank");
//   };

//   const polylinePositions: [number, number][] = agentLoc 
//       ? [agentLoc, ...routeSteps.map(s => [s.location.lat, s.location.lng] as [number, number])] 
//       : [];

//   if (!agentLoc) {
//     return (
//         <div className="min-h-screen flex items-center justify-center">
//             <div className="text-center glass-card p-8 border border-emerald-500/20 max-w-sm mx-auto">
//                 <Navigation className="w-12 h-12 mx-auto animate-pulse mb-4 text-emerald-500" />
//                 <h2 className="text-xl font-bold text-white">Acquiring GPS...</h2>
//                 <div className="mt-6 pt-6 border-t border-white/10">
//                     <button 
//                         onClick={() => { setAgentLoc([17.3850, 78.4867]); toast.success("Simulated GPS Activated!"); }}
//                         className="w-full bg-primary/20 hover:bg-primary/40 text-primary border border-primary/50 px-4 py-2 rounded-lg text-sm font-bold transition-colors"
//                     >
//                         Simulate Location (Testing)
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );
//   }

//   return (
//     <div className="min-h-screen pt-24 px-4 max-w-7xl mx-auto flex flex-col md:flex-row gap-6 pb-20">
      
//       {/* LEFT PANEL */}
//       <div className="w-full md:w-1/3 space-y-6">
//         <h1 className="text-2xl font-display font-bold">Agent <span className="gradient-text">Console</span></h1>

//         <div className="glass-card p-1 flex">
//             <button onClick={() => setActiveTab("requests")} className={`flex-1 flex justify-center items-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === "requests" ? "bg-primary text-black" : "text-muted-foreground hover:text-white"}`}>
//                 <List className="w-4 h-4" /> Requests ({availableTasks.length})
//             </button>
//             <button onClick={() => setActiveTab("routes")} className={`flex-1 flex justify-center items-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === "routes" ? "bg-primary text-black" : "text-muted-foreground hover:text-white"}`}>
//                 <MapIcon className="w-4 h-4" /> AI Route ({routeSteps.length})
//             </button>
//         </div>

//         <AnimatePresence mode="wait">
//             {/* REQUESTS LIST */}
//             {activeTab === "requests" && (
//                 <motion.div key="req" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-10}} className="space-y-3">
//                     {availableTasks.length === 0 ? <p className="text-sm text-muted-foreground text-center p-4 glass-card">No new requests nearby.</p> : 
//                     availableTasks.map(t => (
//                         <div key={t._id} className="glass-card p-4 border-l-4 border-yellow-400">
//                             <div className="flex justify-between items-start mb-3">
//                                 <div>
//                                     <p className="font-bold text-white text-lg">{t.foodType}</p>
//                                     <p className="text-emerald-400 text-sm">{t.quantity}kg • Expires in {t.expiry}</p>
//                                 </div>
//                                 <button onClick={() => handleAccept(t._id)} className="btn-glow-solid px-4 py-2 text-xs">Add to Route</button>
//                             </div>
//                             <div className="flex items-center gap-1 text-xs text-muted-foreground">
//                                 <MapPin className="w-3 h-3" /> Pickup: {t.location?.lat ? "Location Provided" : "Unknown"}
//                             </div>
//                         </div>
//                     ))}
//                 </motion.div>
//             )}

//             {/* ROUTE LIST */}
//             {activeTab === "routes" && (
//                 <motion.div key="rt" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-10}} className="space-y-4">
//                     {!currentTarget ? (
//                         <div className="glass-card p-6 text-center text-muted-foreground">
//                             <Truck className="w-12 h-12 mx-auto mb-3 opacity-20" />
//                             No active tasks.
//                         </div>
//                     ) : (
//                         <>
//                             {/* ACTIVE CARD */}
//                             <div className={`glass-card p-0 border-l-4 relative overflow-hidden ${currentTarget.urgent ? 'border-red-500 bg-red-500/10' : 'border-emerald-500 bg-emerald-500/5'}`}>
//                                 <div className="absolute top-0 right-0 bg-gradient-to-l from-yellow-400 to-amber-500 text-black text-[10px] font-bold px-3 py-1 rounded-bl-xl shadow-md flex items-center gap-1 z-10">
//                                     <HeartHandshake className="w-3 h-3" /> Sponsored by {getSponsor(currentTarget.task._id)}
//                                 </div>

//                                 <div className="p-6 pt-7">
//                                     <h2 className={`text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-2 ${currentTarget.urgent ? 'text-red-500' : 'text-emerald-500'}`}>
//                                         {currentTarget.urgent ? <><ShieldAlert className="w-4 h-4"/> Urgent Delivery Required</> : "Next Stop (AI Optimized)"}
//                                     </h2>
//                                     <h3 className="text-xl font-bold text-white mb-1">
//                                         {currentTarget.type === 'pickup' ? "Pickup" : "Deliver"} {currentTarget.task.foodType}
//                                     </h3>
//                                     <p className="text-sm text-muted-foreground mb-4">
//                                         {currentTarget.type === 'pickup' ? "From: " + (currentTarget.task.donor?.name || "Donor") : "To: " + (currentTarget.task.receiver?.name || "Receiver")}
//                                     </p>

//                                     <div className="grid grid-cols-2 gap-3">
//                                         <button onClick={openGoogleMaps} className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-lg flex items-center justify-center gap-2 font-bold transition-colors">
//                                             <Navigation className="w-4 h-4" /> Navigate
//                                         </button>
                                        
//                                         {/* --- 🔑 SCANNER BUTTON --- */}
//                                         <button onClick={() => initiateVerification(currentTarget)} className="w-full bg-emerald-500 hover:bg-emerald-400 text-black py-3 rounded-lg flex items-center justify-center gap-2 font-bold transition-colors shadow-lg shadow-emerald-500/20">
//                                             <ScanLine className="w-4 h-4" /> Scan to {currentTarget.type === 'pickup' ? "Pickup" : "Deliver"}
//                                         </button>
//                                     </div>
//                                 </div>
//                             </div>

//                             {/* UPCOMING STEPS */}
//                             {routeSteps.length > 1 && (
//                                 <div className="mt-4">
//                                     <h4 className="text-xs font-bold text-muted-foreground uppercase mb-3">Planned Route</h4>
//                                     <div className="space-y-2 relative before:absolute before:inset-0 before:ml-[15px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
//                                         {routeSteps.slice(1).map((step, idx) => (
//                                             <div key={step.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active glass-card p-3 rounded-xl opacity-70">
//                                                 <div className="flex items-center gap-3">
//                                                     <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${step.urgent ? 'bg-red-500/20 text-red-500' : (step.type === 'pickup' ? 'bg-[#00FFB2]/20 text-[#00FFB2]' : 'bg-blue-500/20 text-blue-400')}`}>
//                                                         {idx + 2}
//                                                     </div>
//                                                     <div>
//                                                         <p className="font-bold text-sm text-white flex items-center gap-2">
//                                                             {step.type === 'pickup' ? "Pickup" : "Drop-off"} {step.task.foodType}
//                                                             {step.urgent && <AlertTriangle className="w-3 h-3 text-red-500" />}
//                                                         </p>
//                                                     </div>
//                                                 </div>
//                                             </div>
//                                         ))}
//                                     </div>
//                                 </div>
//                             )}
//                         </>
//                     )}
//                 </motion.div>
//             )}
//         </AnimatePresence>
//       </div>

//       {/* MAP PANEL */}
//       <div className="w-full md:w-2/3 glass-card p-1 h-[600px] relative rounded-xl overflow-hidden">
//         <MapContainer center={agentLoc} zoom={13} style={{ height: "100%", width: "100%" }}>
//             <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
//             <RecenterMap lat={agentLoc[0]} lng={agentLoc[1]} />

//             <Marker position={agentLoc}><Popup>You (Live)</Popup></Marker>

//             {activeTab === "requests" && availableTasks.map(t => t.location && (
//                 <Marker key={t._id} position={[t.location.lat, t.location.lng]}>
//                     <Popup>Pickup: {t.foodType}</Popup>
//                 </Marker>
//             ))}

//             {activeTab === "routes" && routeSteps.map((step, idx) => (
//                 <Marker key={step.id} position={[step.location.lat, step.location.lng]} icon={createNumberedIcon(idx + 1, step.type === 'pickup', step.urgent)}>
//                     <Popup>{step.type === 'pickup' ? "Pickup" : "Deliver"}: {step.task.foodType}</Popup>
//                 </Marker>
//             ))}

//             {activeTab === "routes" && routeSteps.length > 0 && (
//                 <Polyline positions={polylinePositions} pathOptions={{ color: "#00FFB2", weight: 4, dashArray: "10,10" }} />
//             )}
//         </MapContainer>
        
//         {currentTarget && activeTab === "routes" && (
//             <button 
//                 onClick={openGoogleMaps}
//                 className="absolute bottom-6 right-6 z-[400] flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-full shadow-lg font-bold transition-transform hover:scale-105 active:scale-95 group"
//             >
//                 <MapIcon className="w-5 h-5" />
//                 <span>Open Next Stop in Maps</span>
//                 <ExternalLink className="w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform" />
//             </button>
//         )}
//       </div>

//       {/* --- 📷 SCANNER MODAL (NEW) --- */}
//       <AnimatePresence>
//         {scanningStep && (
//             <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[500] flex items-center justify-center bg-black/95 backdrop-blur-md p-4">
//                 <div className="w-full max-w-md bg-[#0B0F1A] border border-white/10 rounded-2xl overflow-hidden relative shadow-2xl">
                    
//                     {/* Header */}
//                     <div className="p-4 flex justify-between items-center bg-white/5 border-b border-white/10">
//                         <h3 className="font-bold flex items-center gap-2 text-white">
//                             <ScanLine className="text-emerald-400 w-5 h-5" /> 
//                             Verify {scanningStep.type === "pickup" ? "Pickup" : "Delivery"}
//                         </h3>
//                         <button onClick={() => setScanningStep(null)} className="p-2 hover:bg-white/10 rounded-full text-white"><X className="w-5 h-5" /></button>
//                     </div>

//                     {/* Camera Area */}
//                     <div className="relative aspect-square bg-black">
//                         <QrReader
//                             onResult={handleScanResult}
//                             constraints={{ facingMode: 'environment' }}
//                             containerStyle={{ width: '100%', height: '100%' }}
//                             videoStyle={{ objectFit: 'cover' }}
//                         />
                        
//                         {/* Overlay Frame */}
//                         <div className="absolute inset-0 border-[40px] border-black/60 pointer-events-none flex items-center justify-center">
//                             <div className="w-64 h-64 border-2 border-emerald-500/50 rounded-lg relative shadow-[0_0_15px_rgba(16,185,129,0.5)]">
//                                 <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-emerald-500 -mt-1 -ml-1 rounded-tl-lg" />
//                                 <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-emerald-500 -mt-1 -mr-1 rounded-tr-lg" />
//                                 <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-emerald-500 -mb-1 -ml-1 rounded-bl-lg" />
//                                 <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-emerald-500 -mb-1 -mr-1 rounded-br-lg" />
//                                 <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-red-500/50 animate-pulse shadow-[0_0_10px_red]" />
//                             </div>
//                         </div>
                        
//                         <div className="absolute bottom-6 left-0 right-0 text-center">
//                             <p className="text-white/90 text-sm font-medium bg-black/50 backdrop-blur inline-block px-4 py-1.5 rounded-full border border-white/10">
//                                 Scan the {scanningStep.type === "pickup" ? "Donor's" : "Receiver's"} QR Code
//                             </p>
//                         </div>
//                     </div>

//                     {/* Manual Fallback */}
//                     <div className="p-4 bg-[#0B0F1A] border-t border-white/10">
//                         <div className="flex gap-2">
//                             <input 
//                                 type="text" 
//                                 placeholder="Or enter 4-digit OTP" 
//                                 className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-emerald-500 transition-colors placeholder:text-gray-500"
//                                 value={manualOtp}
//                                 onChange={(e) => setManualOtp(e.target.value)}
//                             />
//                             <button 
//                                 onClick={() => submitVerification(manualOtp)}
//                                 className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg font-bold text-sm transition-colors disabled:opacity-50"
//                                 disabled={manualOtp.length < 4}
//                             >
//                                 Verify
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default Volunteer;








import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet";
import { Truck, MapPin, Navigation, PackageCheck, CheckCircle2, ExternalLink, List, Map as MapIcon, AlertTriangle, ShieldAlert, HeartHandshake, Sparkles, ScanLine, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { QrReader } from "react-qr-reader"; // 📦 npm install react-qr-reader --legacy-peer-deps
import "leaflet/dist/leaflet.css";
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

// --- CONFIG ---
const API_URL = "http://10.250.30.97:5000";

const DefaultIcon = L.icon({
  iconUrl: icon, shadowUrl: iconShadow,
  iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34]
});
L.Marker.prototype.options.icon = DefaultIcon;

// --- MOCK SPONSORS ---
const SPONSORS = [
    "Google CSR", "Tech Mahindra Foundation", "Amazon Care", 
    "Zomato Feeding India", "Swiggy Genie", "Tata Trusts", "Local Lions Club"
];

const getSponsor = (id: string) => {
    if (!id) return SPONSORS[0];
    const index = id.charCodeAt(id.length - 1) % SPONSORS.length;
    return SPONSORS[index];
};

// --- HELPERS ---
const calcDist = (loc1: {lat: number, lng: number}, loc2: {lat: number, lng: number}) => {
    if (!loc1 || !loc2) return 999;
    const R = 6371; 
    const dLat = (loc2.lat - loc1.lat) * Math.PI / 180;
    const dLon = (loc2.lng - loc1.lng) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) + Math.cos(loc1.lat * Math.PI / 180) * Math.cos(loc2.lat * Math.PI / 180) * Math.sin(dLon/2) * Math.sin(dLon/2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
};

const parseTimeToMins = (timeStr: string) => {
    if(!timeStr) return 120; 
    const str = timeStr.toLowerCase();
    const val = parseFloat(str);
    if (isNaN(val)) return 120;
    if (str.includes('hour') || str.includes('hr')) return val * 60;
    return val; 
};

const createNumberedIcon = (num: number, isPickup: boolean, isUrgent: boolean = false) => {
    const color = isUrgent ? '#EF4444' : (isPickup ? '#00FFB2' : '#3B82F6'); 
    return L.divIcon({
        className: 'custom-div-icon',
        html: `<div style="background-color: ${color}; color: ${isPickup && !isUrgent ? 'black' : 'white'}; width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; border: 2px solid white; box-shadow: 0 0 8px rgba(0,0,0,0.5);">${num}</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
    });
};

const RecenterMap = ({ lat, lng }: { lat: number, lng: number }) => {
  const map = useMap();
  useEffect(() => { map.setView([lat, lng], map.getZoom()); }, [lat, lng, map]);
  return null;
};

const Volunteer = () => {
  const { user } = useAuth();
  
  // --- STATE ---
  const [activeTab, setActiveTab] = useState<"requests" | "routes">("requests");
  const [availableTasks, setAvailableTasks] = useState<any[]>([]); 
  const [myTasks, setMyTasks] = useState<any[]>([]); 
  const [agentLoc, setAgentLoc] = useState<[number, number] | null>(null);
  
  // --- SCANNER STATE ---
  const [scanningStep, setScanningStep] = useState<any | null>(null);
  const [manualOtp, setManualOtp] = useState("");

  useEffect(() => {
    if (!navigator.geolocation) {
        toast.error("Geolocation not supported");
        return;
    }
    const watchId = navigator.geolocation.watchPosition(
        (pos) => setAgentLoc([pos.coords.latitude, pos.coords.longitude]),
        (err) => console.error(err),
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  useEffect(() => { fetchTasks(); }, []);

  // Broadcast Location
  useEffect(() => {
    if (myTasks.length === 0 || !agentLoc) return;
    const broadcast = () => {
        myTasks.forEach(task => {
            fetch(`${API_URL}/api/donation/${task._id}/location`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ lat: agentLoc[0], lng: agentLoc[1] })
            }).catch(() => {});
        });
    };
    broadcast();
    const interval = setInterval(broadcast, 3000);
    return () => clearInterval(interval);
  }, [agentLoc, myTasks]);

  const fetchTasks = async () => {
    try {
        const resAvail = await fetch(`${API_URL}/api/donations?status=searching_agent`);
        setAvailableTasks(await resAvail.json());

        if (user?.id) {
            const resMy = await fetch(`${API_URL}/api/donations?agentId=${user.id}`);
            const dataMy = await resMy.json();
            setMyTasks(dataMy.filter((t: any) => t.status === "assigned" || t.status === "transit"));
        }
    } catch (err) { console.error("Sync Error", err); }
  };

  const handleAccept = async (id: string) => {
    const sponsorName = getSponsor(id);
    await fetch(`${API_URL}/api/donation/${id}/claim`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ agentId: user?.id, agentName: user?.name })
    });
    
    toast.success(
        <div className="flex flex-col">
            <span className="font-bold">Trip Accepted!</span>
            <span className="text-xs opacity-90 flex items-center gap-1">
                <Sparkles size={12} className="text-yellow-400" /> Sponsored by {sponsorName}
            </span>
        </div>
    );
    
    setActiveTab("routes");
    fetchTasks();
  };

  // --- HANDLE BUTTON CLICKS (Pickup vs Delivery) ---
  const handleActionClick = async (step: any) => {
      // 1. IF PICKUP -> NO SCANNER NEEDED (Just confirm)
      if (step.type === "pickup") {
          try {
              const res = await fetch(`${API_URL}/api/donation/${step.task._id}/pickup`, { method: "PUT" });
              if (res.ok) {
                  toast.success("✅ Picked Up Successfully!");
                  fetchTasks();
              } else {
                  toast.error("Pickup Failed");
              }
          } catch(e) { toast.error("Network Error"); }
      } 
      // 2. IF DELIVERY -> OPEN SCANNER
      else {
          setScanningStep(step);
          setManualOtp("");
      }
  };

  // --- 📷 QR VERIFICATION LOGIC (Only for Delivery) ---
  const handleScanResult = async (result: any, error: any) => {
      if (result) {
          const code = result?.text || result;
          await submitVerification(code);
      }
  };

  const submitVerification = async (otp: string) => {
      if (!scanningStep) return;
      
      try {
          const res = await fetch(`${API_URL}/api/donation/${scanningStep.task._id}/deliver`, { 
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ otp: otp }) 
          });

          const data = await res.json();

          if (res.ok) {
              toast.success(`✅ Verified! ${data.message}`);
              setScanningStep(null); // Close Scanner
              fetchTasks(); // Refresh List
          } else {
              toast.error(`❌ INVALID QR: ${data.error}`);
          }
      } catch (err) {
          toast.error("Network error during verification");
      }
  };

  // --- ROUTING LOGIC ---
  const optimizeRoute = () => {
      if (!agentLoc || myTasks.length === 0) return [];
      
      const tasksWithTime = myTasks.map(t => ({ ...t, expiryMins: parseTimeToMins(t.expiry) }));
      let currentLoc = { lat: agentLoc[0], lng: agentLoc[1] };
      
      let unvisitedPickups = tasksWithTime.filter(t => t.status === "assigned");
      let trunk = tasksWithTime.filter(t => t.status === "transit");
      
      let steps = [];
      let currentTimeMins = 0; 
      const AVG_SPEED_KM_MIN = 0.5; 
      const STOP_TIME = 5; 
      let safety = 0; 
      
      while ((unvisitedPickups.length > 0 || trunk.length > 0) && safety < 100) {
          safety++;
          let bestStep = null;
          let isPickup = false;
          let stepIndex = -1;

          // 1. HARD SPOILAGE CONSTRAINT
          const isPickupValid = (pickupTask: any) => {
              const pLoc = pickupTask.location || { lat: 17.385, lng: 78.486 };
              const timeToP = (calcDist(currentLoc, pLoc) / AVG_SPEED_KM_MIN) + STOP_TIME;
              const simulatedTime = currentTimeMins + timeToP;

              for (let i = 0; i < trunk.length; i++) {
                  const dLoc = trunk[i].receiver?.location || { lat: 17.385, lng: 78.486 };
                  const timeToD = (calcDist(pLoc, dLoc) / AVG_SPEED_KM_MIN) + STOP_TIME;
                  if (simulatedTime + timeToD > trunk[i].expiryMins) return false; 
              }
              return true; 
          };

          const validPickups = unvisitedPickups.filter(p => isPickupValid(p));

          // 2. CHECK TRUNK EXPIRY
          let criticalDropoff = null;
          let minTimeLeft = Infinity;
          trunk.forEach((t, i) => {
              const dLoc = t.receiver?.location || { lat: 17.385, lng: 78.486 };
              const travelTime = (calcDist(currentLoc, dLoc) / AVG_SPEED_KM_MIN) + STOP_TIME;
              const timeLeft = t.expiryMins - (currentTimeMins + travelTime);
              
              if (timeLeft < 30 && timeLeft < minTimeLeft) {
                  minTimeLeft = timeLeft;
                  criticalDropoff = { task: t, index: i };
              }
          });

          // 3. DECISION LOGIC
          if (criticalDropoff) {
              bestStep = criticalDropoff.task;
              isPickup = false;
              stepIndex = criticalDropoff.index;
          } 
          else if (validPickups.length > 0) {
              let minDist = Infinity;
              validPickups.forEach((p) => {
                  const idx = unvisitedPickups.findIndex(up => up._id === p._id);
                  const dist = calcDist(currentLoc, p.location || { lat: 17.385, lng: 78.486 });
                  if (dist < minDist) { minDist = dist; bestStep = p; isPickup = true; stepIndex = idx; }
              });
          } 
          else if (trunk.length > 0) {
              let bestDropScore = Infinity;
              trunk.forEach((t, i) => {
                  const dLoc = t.receiver?.location || { lat: 17.385, lng: 78.486 };
                  const dist = calcDist(currentLoc, dLoc);
                  const travelTime = (dist / AVG_SPEED_KM_MIN) + STOP_TIME;
                  const timeLeft = t.expiryMins - (currentTimeMins + travelTime);
                  
                  let score = dist;
                  if (timeLeft < 60) score -= (60 - timeLeft) * 2; 
                  
                  if (score < bestDropScore) { bestDropScore = score; bestStep = t; isPickup = false; stepIndex = i; }
              });
          } else {
              let minDist = Infinity;
              unvisitedPickups.forEach((p, i) => {
                  const dist = calcDist(currentLoc, p.location || { lat: 17.385, lng: 78.486 });
                  if(dist < minDist) { minDist = dist; bestStep = p; isPickup = true; stepIndex = i; }
              });
          }

          if (!bestStep) break;

          if (isPickup) {
              const stepLoc = bestStep.location || { lat: 17.3850, lng: 78.4867 };
              steps.push({ id: `p_${bestStep._id}`, type: 'pickup', task: bestStep, location: stepLoc, urgent: false });
              unvisitedPickups.splice(stepIndex, 1);
              trunk.push(bestStep); 
              currentTimeMins += (calcDist(currentLoc, stepLoc) / AVG_SPEED_KM_MIN) + STOP_TIME; 
              currentLoc = stepLoc;
          } else {
              const recLoc = bestStep.receiver?.location || {lat: 17.385, lng: 78.486};
              const urgent = (bestStep.expiryMins - currentTimeMins) < 45;
              steps.push({ id: `d_${bestStep._id}`, type: 'dropoff', task: bestStep, location: recLoc, urgent: urgent });
              trunk.splice(stepIndex, 1); 
              currentTimeMins += (calcDist(currentLoc, recLoc) / AVG_SPEED_KM_MIN) + STOP_TIME;
              currentLoc = recLoc;
          }
      }
      return steps;
  };

  const routeSteps = optimizeRoute();
  const currentTarget = routeSteps.length > 0 ? routeSteps[0] : null;

  const openGoogleMaps = () => {
      if (!currentTarget || !agentLoc) return;
      const origin = `${agentLoc[0]},${agentLoc[1]}`;
      const destination = `${currentTarget.location.lat},${currentTarget.location.lng}`;
      window.open(`https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=driving`, "_blank");
  };

  const polylinePositions: [number, number][] = agentLoc 
      ? [agentLoc, ...routeSteps.map(s => [s.location.lat, s.location.lng] as [number, number])] 
      : [];

  if (!agentLoc) {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="text-center glass-card p-8 border border-emerald-500/20 max-w-sm mx-auto">
                <Navigation className="w-12 h-12 mx-auto animate-pulse mb-4 text-emerald-500" />
                <h2 className="text-xl font-bold text-white">Acquiring GPS...</h2>
                <div className="mt-6 pt-6 border-t border-white/10">
                    <button 
                        onClick={() => { setAgentLoc([17.3850, 78.4867]); toast.success("Simulated GPS Activated!"); }}
                        className="w-full bg-primary/20 hover:bg-primary/40 text-primary border border-primary/50 px-4 py-2 rounded-lg text-sm font-bold transition-colors"
                    >
                        Simulate Location (Testing)
                    </button>
                </div>
            </div>
        </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 px-4 max-w-7xl mx-auto flex flex-col md:flex-row gap-6 pb-20">
      
      {/* LEFT PANEL */}
      <div className="w-full md:w-1/3 space-y-6">
        <h1 className="text-2xl font-display font-bold">Agent <span className="gradient-text">Console</span></h1>

        <div className="glass-card p-1 flex">
            <button onClick={() => setActiveTab("requests")} className={`flex-1 flex justify-center items-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === "requests" ? "bg-primary text-black" : "text-muted-foreground hover:text-white"}`}>
                <List className="w-4 h-4" /> Requests ({availableTasks.length})
            </button>
            <button onClick={() => setActiveTab("routes")} className={`flex-1 flex justify-center items-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === "routes" ? "bg-primary text-black" : "text-muted-foreground hover:text-white"}`}>
                <MapIcon className="w-4 h-4" /> AI Route ({routeSteps.length})
            </button>
        </div>

        <AnimatePresence mode="wait">
            {/* REQUESTS LIST */}
            {activeTab === "requests" && (
                <motion.div key="req" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-10}} className="space-y-3">
                    {availableTasks.length === 0 ? <p className="text-sm text-muted-foreground text-center p-4 glass-card">No new requests nearby.</p> : 
                    availableTasks.map(t => (
                        <div key={t._id} className="glass-card p-4 border-l-4 border-yellow-400">
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <p className="font-bold text-white text-lg">{t.foodType}</p>
                                    <p className="text-emerald-400 text-sm">{t.quantity}kg • Expires in {t.expiry}</p>
                                </div>
                                <button onClick={() => handleAccept(t._id)} className="btn-glow-solid px-4 py-2 text-xs">Add to Route</button>
                            </div>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <MapPin className="w-3 h-3" /> Pickup: {t.location?.lat ? "Location Provided" : "Unknown"}
                            </div>
                        </div>
                    ))}
                </motion.div>
            )}

            {/* ROUTE LIST */}
            {activeTab === "routes" && (
                <motion.div key="rt" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-10}} className="space-y-4">
                    {!currentTarget ? (
                        <div className="glass-card p-6 text-center text-muted-foreground">
                            <Truck className="w-12 h-12 mx-auto mb-3 opacity-20" />
                            No active tasks.
                        </div>
                    ) : (
                        <>
                            {/* ACTIVE CARD */}
                            <div className={`glass-card p-0 border-l-4 relative overflow-hidden ${currentTarget.urgent ? 'border-red-500 bg-red-500/10' : 'border-emerald-500 bg-emerald-500/5'}`}>
                                <div className="absolute top-0 right-0 bg-gradient-to-l from-yellow-400 to-amber-500 text-black text-[10px] font-bold px-3 py-1 rounded-bl-xl shadow-md flex items-center gap-1 z-10">
                                    <HeartHandshake className="w-3 h-3" /> Sponsored by {getSponsor(currentTarget.task._id)}
                                </div>

                                <div className="p-6 pt-7">
                                    <h2 className={`text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-2 ${currentTarget.urgent ? 'text-red-500' : 'text-emerald-500'}`}>
                                        {currentTarget.urgent ? <><ShieldAlert className="w-4 h-4"/> Urgent Delivery Required</> : "Next Stop (AI Optimized)"}
                                    </h2>
                                    <h3 className="text-xl font-bold text-white mb-1">
                                        {currentTarget.type === 'pickup' ? "Pickup" : "Deliver"} {currentTarget.task.foodType}
                                    </h3>
                                    <p className="text-sm text-muted-foreground mb-4">
                                        {currentTarget.type === 'pickup' ? "From: " + (currentTarget.task.donor?.name || "Donor") : "To: " + (currentTarget.task.receiver?.name || "Receiver")}
                                    </p>

                                    <div className="grid grid-cols-2 gap-3">
                                        <button onClick={openGoogleMaps} className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-lg flex items-center justify-center gap-2 font-bold transition-colors">
                                            <Navigation className="w-4 h-4" /> Navigate
                                        </button>
                                        
                                        {/* --- 🔑 SMART ACTION BUTTON --- */}
                                        <button 
                                            onClick={() => handleActionClick(currentTarget)} 
                                            className={`w-full text-black py-3 rounded-lg flex items-center justify-center gap-2 font-bold transition-colors shadow-lg shadow-emerald-500/20 ${currentTarget.type === 'pickup' ? 'bg-[#00FFB2] hover:bg-[#00FFB2]/80' : 'bg-emerald-500 hover:bg-emerald-400'}`}
                                        >
                                            {currentTarget.type === 'pickup' ? (
                                                <><PackageCheck className="w-4 h-4" /> Collected</>
                                            ) : (
                                                <><ScanLine className="w-4 h-4" /> Scan to Deliver</>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* UPCOMING STEPS */}
                            {routeSteps.length > 1 && (
                                <div className="mt-4">
                                    <h4 className="text-xs font-bold text-muted-foreground uppercase mb-3">Planned Route</h4>
                                    <div className="space-y-2 relative before:absolute before:inset-0 before:ml-[15px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
                                        {routeSteps.slice(1).map((step, idx) => (
                                            <div key={step.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active glass-card p-3 rounded-xl opacity-70">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${step.urgent ? 'bg-red-500/20 text-red-500' : (step.type === 'pickup' ? 'bg-[#00FFB2]/20 text-[#00FFB2]' : 'bg-blue-500/20 text-blue-400')}`}>
                                                        {idx + 2}
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-sm text-white flex items-center gap-2">
                                                            {step.type === 'pickup' ? "Pickup" : "Drop-off"} {step.task.foodType}
                                                            {step.urgent && <AlertTriangle className="w-3 h-3 text-red-500" />}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </motion.div>
            )}
        </AnimatePresence>
      </div>

      {/* MAP PANEL */}
      <div className="w-full md:w-2/3 glass-card p-1 h-[600px] relative rounded-xl overflow-hidden">
        <MapContainer center={agentLoc} zoom={13} style={{ height: "100%", width: "100%" }}>
            <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
            <RecenterMap lat={agentLoc[0]} lng={agentLoc[1]} />

            <Marker position={agentLoc}><Popup>You (Live)</Popup></Marker>

            {activeTab === "requests" && availableTasks.map(t => t.location && (
                <Marker key={t._id} position={[t.location.lat, t.location.lng]}>
                    <Popup>Pickup: {t.foodType}</Popup>
                </Marker>
            ))}

            {activeTab === "routes" && routeSteps.map((step, idx) => (
                <Marker key={step.id} position={[step.location.lat, step.location.lng]} icon={createNumberedIcon(idx + 1, step.type === 'pickup', step.urgent)}>
                    <Popup>{step.type === 'pickup' ? "Pickup" : "Deliver"}: {step.task.foodType}</Popup>
                </Marker>
            ))}

            {activeTab === "routes" && routeSteps.length > 0 && (
                <Polyline positions={polylinePositions} pathOptions={{ color: "#00FFB2", weight: 4, dashArray: "10,10" }} />
            )}
        </MapContainer>
        
        {currentTarget && activeTab === "routes" && (
            <button 
                onClick={openGoogleMaps}
                className="absolute bottom-6 right-6 z-[400] flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-full shadow-lg font-bold transition-transform hover:scale-105 active:scale-95 group"
            >
                <MapIcon className="w-5 h-5" />
                <span>Open Next Stop in Maps</span>
                <ExternalLink className="w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform" />
            </button>
        )}
      </div>

      {/* --- 📷 SCANNER MODAL (Only for Delivery) --- */}
      <AnimatePresence>
        {scanningStep && (
            <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[500] flex items-center justify-center bg-black/95 backdrop-blur-md p-4">
                <div className="w-full max-w-md bg-[#0B0F1A] border border-white/10 rounded-2xl overflow-hidden relative shadow-2xl">
                    
                    {/* Header */}
                    <div className="p-4 flex justify-between items-center bg-white/5 border-b border-white/10">
                        <h3 className="font-bold flex items-center gap-2 text-white">
                            <ScanLine className="text-emerald-400 w-5 h-5" /> 
                            Verify Delivery
                        </h3>
                        <button onClick={() => setScanningStep(null)} className="p-2 hover:bg-white/10 rounded-full text-white"><X className="w-5 h-5" /></button>
                    </div>

                    {/* Camera Area */}
                    <div className="relative aspect-square bg-black">
                        <QrReader
                            onResult={handleScanResult}
                            constraints={{ facingMode: 'environment' }}
                            containerStyle={{ width: '100%', height: '100%' }}
                            videoStyle={{ objectFit: 'cover' }}
                        />
                        
                        {/* Overlay Frame */}
                        <div className="absolute inset-0 border-[40px] border-black/60 pointer-events-none flex items-center justify-center">
                            <div className="w-64 h-64 border-2 border-emerald-500/50 rounded-lg relative shadow-[0_0_15px_rgba(16,185,129,0.5)]">
                                <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-emerald-500 -mt-1 -ml-1 rounded-tl-lg" />
                                <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-emerald-500 -mt-1 -mr-1 rounded-tr-lg" />
                                <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-emerald-500 -mb-1 -ml-1 rounded-bl-lg" />
                                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-emerald-500 -mb-1 -mr-1 rounded-br-lg" />
                                <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-red-500/50 animate-pulse shadow-[0_0_10px_red]" />
                            </div>
                        </div>
                        
                        <div className="absolute bottom-6 left-0 right-0 text-center">
                            <p className="text-white/90 text-sm font-medium bg-black/50 backdrop-blur inline-block px-4 py-1.5 rounded-full border border-white/10">
                                Scan the Receiver's QR Code
                            </p>
                        </div>
                    </div>

                    {/* Manual Fallback */}
                    <div className="p-4 bg-[#0B0F1A] border-t border-white/10">
                        <div className="flex gap-2">
                            <input 
                                type="text" 
                                placeholder="Or enter 4-digit OTP" 
                                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-emerald-500 transition-colors placeholder:text-gray-500"
                                value={manualOtp}
                                onChange={(e) => setManualOtp(e.target.value)}
                            />
                            <button 
                                onClick={() => submitVerification(manualOtp)}
                                className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg font-bold text-sm transition-colors disabled:opacity-50"
                                disabled={manualOtp.length < 4}
                            >
                                Verify
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Volunteer;