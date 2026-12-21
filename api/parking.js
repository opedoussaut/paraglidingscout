import {googleDestination,parkingCode,knownParking} from '../dist/navigation.mjs';
import catalog from '../dist/hike-pyrenees.json' with {type:'json'};
const allowed=new Set(catalog.flatMap(p=>p.routes.map(r=>parkingCode(r.parking))).filter(Boolean));
const headers={'Cache-Control':'public, max-age=86400, s-maxage=604800','Content-Type':'application/json; charset=utf-8'};
const errorHeaders={'Cache-Control':'public, max-age=60, s-maxage=300','Content-Type':'application/json; charset=utf-8'};
export async function GET(request){
  const code=new URL(request.url).searchParams.get('code');
  if(!allowed.has(code))return Response.json({error:'UNKNOWN_PARKING'},{status:404,headers:errorHeaders});
  if(knownParking[code])return Response.json(knownParking[code],{headers});
  // Follow no arbitrary URL: the request is strictly restricted to an allowlisted Google short link.
  try{
    const response=await fetch('https://goo.gl/maps/'+code,{redirect:'manual',signal:AbortSignal.timeout(6000),headers:{'Accept':'text/html'}});
    const location=response.headers.get('location');
    const point=location&&googleDestination(location);
    await response.body?.cancel();
    if(point)return Response.json(point,{headers});
    return Response.json({error:'GPS_NOT_AVAILABLE'},{status:404,headers:errorHeaders});
  }catch(e){console.error('Parking redirect unavailable:',e.name);return Response.json({error:'SOURCE_UNAVAILABLE'},{status:503,headers:errorHeaders})}
}
