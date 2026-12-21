export const LEVELS=[1000,975,950,925,900,850,800,700,600,500];
export const VERTICAL_VARS=['wind_speed_10m','wind_gusts_10m','wind_direction_10m','shortwave_radiation','boundary_layer_height','cape','temperature_2m',...LEVELS.flatMap(p=>['wind_speed_'+p+'hPa','wind_direction_'+p+'hPa','geopotential_height_'+p+'hPa'])];
const finite=Number.isFinite;
export function verticalRows(data,day,observedAltitude){
 const h=data?.hourly;if(!Array.isArray(h?.time))return [];
 const altitude=finite(observedAltitude)?observedAltitude:finite(data.elevation)?data.elevation:null;
 return h.time.map((t,i)=>{
  if(t.slice(0,10)!==day)return null;
  const levels=LEVELS.map(level=>({level,height:h['geopotential_height_'+level+'hPa']?.[i],speed:h['wind_speed_'+level+'hPa']?.[i],dir:h['wind_direction_'+level+'hPa']?.[i]})).filter(p=>finite(p.height)&&finite(p.speed)&&finite(p.dir)).sort((a,b)=>a.height-b.height);
  const below=altitude===null?null:levels.filter(p=>p.height<altitude).at(-1)||null;
  const above=altitude===null?null:levels.find(p=>p.height>=altitude)||null;
  const near=altitude===null?null:[below,above].filter(Boolean).sort((a,b)=>Math.abs(a.height-altitude)-Math.abs(b.height-altitude))[0]||null;
  return {time:t,altitude,below,above,near,surface:{speed:h.wind_speed_10m?.[i],gust:h.wind_gusts_10m?.[i],dir:h.wind_direction_10m?.[i]},radiation:h.shortwave_radiation?.[i],pbl:h.boundary_layer_height?.[i],cape:h.cape?.[i],temperature:h.temperature_2m?.[i]};
 }).filter(Boolean);
}
