// Use only explicit destination coordinates, never a camera/map centre.
export function validPoint(p){return !!p&&Number.isFinite(p.latitude)&&Number.isFinite(p.longitude)&&Math.abs(p.latitude)<=90&&Math.abs(p.longitude)<=180}
export function parseCoordinatePair(value){
  if(typeof value!=='string')return null;
  const m=value.trim().match(/^([+-]?\d+(?:\.\d+)?)\s*[,; ]\s*([+-]?\d+(?:\.\d+)?)$/);
  if(!m)return null;
  const p={latitude:Number(m[1]),longitude:Number(m[2])};return validPoint(p)?p:null;
}
export function googleDestination(value){
  let u;try{u=new URL(value.trim())}catch{return null}
  if(u.protocol!=='https:'||!['www.google.com','google.com','www.google.fr','maps.google.com','maps.google.fr','google.fr'].includes(u.hostname))return null;
  // Only actual map destinations; never interpret @lat,lng as the parking.
  if(!u.pathname.startsWith('/maps')&&!u.hostname.startsWith('maps.'))return null;
  for(const key of ['destination','query','q']){
    const p=parseCoordinatePair(u.searchParams.get(key));if(p)return p;
  }
  let link;try{link=decodeURIComponent(u.pathname)}catch{return null}
  const hits=[...link.matchAll(/!3d([+-]?\d+(?:\.\d+)?)!4d([+-]?\d+(?:\.\d+)?)(?=!|\/|$)/g)];
  if(hits.length!==1)return null;
  return parseCoordinatePair(hits[0][1]+','+hits[0][2]);
}
export function parkingCode(url){return typeof url==='string'?url.trim().match(/^https:\/\/goo\.gl\/maps\/([A-Za-z0-9]{8,40})\/?$/)?.[1]||null:null}
export const knownParking=Object.freeze({
  // Coordinate taken from the actual destination of the supplied map link, not its map centre.
  MMRVsYZm8ozNTHny5:{latitude:42.4867778,longitude:2.1137222}
});
export function sourceParking(url){return googleDestination(url)||knownParking[parkingCode(url)]||null}
export function directionLinks(point){
  if(!validPoint(point))return null;
  const gps=point.latitude+','+point.longitude;
  return {
    google:'https://www.google.com/maps/dir/?'+new URLSearchParams({api:'1',destination:gps,travelmode:'driving',dir_action:'navigate'}),
    waze:'https://waze.com/ul?'+new URLSearchParams({ll:gps,navigate:'yes',utm_source:'paraglidingscout'})
  };
}
export function nearestLandingPoints(site,landings,distance,limit=5){
  if(!validPoint(site))return [];
  return landings.filter(p=>validPoint(p)).map(p=>({point:p,distanceKm:distance(site,p)}))
    .filter(x=>Number.isFinite(x.distanceKm)).sort((a,b)=>Number((site.linkedLandingIds||[]).includes(b.point.suid))-Number((site.linkedLandingIds||[]).includes(a.point.suid))||a.distanceKm-b.distanceKm).slice(0,limit);
}
export function validPersonalParkings(value){
  if(!value||typeof value!=='object'||Array.isArray(value))return {};
  const out={};
  for(const [id,p] of Object.entries(value)){
    if(!/^-?\d+$/.test(id)||!p||typeof p!=='object')continue;
    const entry={};for(const kind of ['landing','start'])if(validPoint(p[kind]))entry[kind]={latitude:p[kind].latitude,longitude:p[kind].longitude};
    if(Object.keys(entry).length)out[id]=entry;
  }
  return out;
}

export function walkingRouteURL(start,end){
  if(!validPoint(start)||!validPoint(end))return null;
  return 'https://data.geopf.fr/navigation/itineraire?'+new URLSearchParams({resource:'bdtopo-valhalla',start:start.longitude+','+start.latitude,end:end.longitude+','+end.latitude,profile:'pedestrian',optimization:'fastest',geometryFormat:'geojson',distanceUnit:'kilometer',timeUnit:'minute',crs:'EPSG:4326'});
}
export function walkingGoogleURL(start,end){
  if(!validPoint(start)||!validPoint(end))return null;
  return 'https://www.google.com/maps/dir/?'+new URLSearchParams({api:'1',origin:start.latitude+','+start.longitude,destination:end.latitude+','+end.longitude,travelmode:'walking'});
}
export function parseWalkingRoute(data){
  const g=data?.geometry;
  if(g?.type!=='LineString'||!Array.isArray(g.coordinates)||g.coordinates.length<2||g.coordinates.length>100000||!g.coordinates.every(c=>Array.isArray(c)&&validPoint({latitude:c[1],longitude:c[0]})))return null;
  return {geometry:g,distanceKm:Number.isFinite(data.distance)?data.distance:null,durationMin:Number.isFinite(data.duration)?data.duration:null};
}
