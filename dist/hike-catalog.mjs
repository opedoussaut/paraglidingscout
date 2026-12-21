import {distance,hikeKnown,isActive} from './engine.mjs';

// Imported points are personal, unverified candidates; never an official catalogue.
export const MAX_KML_BYTES=10*1024*1024;
export const MAX_IMPORT_POINTS=5000;
export const PYRENEES_MAP='https://www.google.com/maps/d/u/0/viewer?hl=en&mid=19q_rdWIkGeOaH_Yl6x_XqHFPvEh9XW6l';
export const JL_MAP='https://www.google.com/maps/d/viewer?mid=12dySbSNaPm5aY-UH7zuqTtJo86AQHp4';
export const AVALANCHE_SOURCES=Object.freeze([
  ['Bivouak · carte des massifs','https://www.bivouak.net/topos/risque-avalanche.html'],
  ['France · BERA Météo-France','https://meteofrance.com/meteo-montagne'],
  ['Suisse · SLF','https://www.slf.ch/fr/bulletin-davalanches-et-situation-nivologique/'],
  ['Espagne · AEMET','https://www.aemet.es/es/eltiempo/prediccion/montana/boletin_peligro_aludes']
]);
export function avalancheGate(result,mode){
  if(mode==='hike'&&result.kind==='good')return {...result,kind:'warn',reason:'Météo à examiner · Risque d’avalanche non évalué'};
  return result;
}
export const externalPoint=s=>s?.externalSource===true;
export function includeSiteForMode(s,mode,conventionOnly){
  if(s.kind&&s.kind!=='takeoff')return false;
  if(mode==='hike')return externalPoint(s)||hikeKnown(s);
  return externalPoint(s)?s.sharedSource==='auvergne'&&!conventionOnly:(!conventionOnly||isActive(s));
}
const validCoord=(lat,lon)=>Number.isFinite(lat)&&Number.isFinite(lon)&&Math.abs(lat)<=90&&Math.abs(lon)<=180;
const limitText=(s,max=200)=>String(s??'').trim().slice(0,max);
const locationKey=s=>`${s.latitude.toFixed(5)},${s.longitude.toFixed(5)}`;
function idFor(key){let h=2166136261;for(const c of key){h=Math.imul(h^c.charCodeAt(0),16777619)}return -1-(h>>>0)}
export function qualifyImportedPoints(points,sourceFile){
  const unique=new Map();
  for(const p of points){
    const lat=p.latitude,lon=p.longitude,name=limitText(p.name);
    if(!name||!validCoord(lat,lon))continue;
    const candidate={externalSource:true,latitude:lat,longitude:lon,toponym:name,city:'',zip:'',altitude:Number.isFinite(p.altitude)&&p.altitude>0&&p.altitude<=9000?p.altitude:null,status:'non_renseigne',convention_type:'etat_conventionnement_inconnu',wind_orientations_ok:null,walkVerified:false,sourceFile:limitText(p.sourceFile||sourceFile,240)};
    const k=locationKey(candidate);if(!unique.has(k)){candidate.suid=idFor(k);unique.set(k,candidate)}
    if(unique.size>MAX_IMPORT_POINTS)throw Error('TOO_MANY_POINTS');
  }
  // Avoid the improbable hash collision without risking an overlapping FFVL ID.
  const seen=new Set();for(const p of unique.values()){while(seen.has(p.suid))p.suid--;seen.add(p.suid)}
  return [...unique.values()];
}
export function restoreImportedPoints(points){
  if(!Array.isArray(points))return[];
  const valid=points.slice(0,MAX_IMPORT_POINTS).filter(p=>externalPoint(p)&&validCoord(p.latitude,p.longitude)&&typeof p.toponym==='string');
  return qualifyImportedPoints(valid.map(p=>({name:p.toponym,latitude:p.latitude,longitude:p.longitude,altitude:p.altitude,sourceFile:p.sourceFile})),valid[0]?.sourceFile||'KML');
}
export function mergeImportedPoints(previous,next){return qualifyImportedPoints([...previous,...next].filter(externalPoint).map(p=>({name:p.toponym,latitude:p.latitude,longitude:p.longitude,altitude:p.altitude,sourceFile:p.sourceFile})))}
export function sharedPyrenees(points){
  const out=[],seen=new Set();
  for(const p of points){
    const qualified=qualifyImportedPoints([{name:p.names.join(' / '),latitude:p.latitude,longitude:p.longitude,altitude:p.altitude}], 'Vols Rando Pyrénées')[0];
    if(!qualified)continue;
    while(seen.has(qualified.suid))qualified.suid--;
    seen.add(qualified.suid);
    out.push({...qualified,sharedSource:'pyrenees',sourceUrl:PYRENEES_MAP,routes:p.routes});
  }
  return out;
}
export const SHARED_NAMES={pyrenees:'Vols Rando Pyrénées',jl:'Marche et Vol JL',auvergne:'Parapente & delta Auvergne'};
export function sharedExtra(points){
  const out=[],seen=new Set();
  for(const p of points){
    const source=SHARED_NAMES[p.source];if(!source)continue;
    const qualified=qualifyImportedPoints([{name:p.names.join(' / '),latitude:p.latitude,longitude:p.longitude,altitude:p.altitude}],source)[0];
    if(!qualified)continue;
    qualified.suid=idFor(p.source+':'+p.kind+':'+locationKey(qualified));
    while(seen.has(qualified.suid))qualified.suid--;
    seen.add(qualified.suid);
    out.push({...qualified,sharedSource:p.source,sourceUrl:p.source==='jl'?JL_MAP:null,kind:p.kind,routes:p.routes});
  }
  return out;
}
export function partitionImports(shared,personal){const keys=new Set(shared.map(locationKey));return personal.filter(p=>!keys.has(locationKey(p)))}
export function compareWithFFVL(imported,ffvl,metres=30){
  return imported.reduce((n,p)=>n+Number(ffvl.some(s=>distance(p,s)*1000<=metres)),0);
}
function directText(node,local){return Array.from(node.children||[]).find(e=>e.localName===local)?.textContent?.trim()||''}
export function pointsFromKml(text){
  if(typeof text!=='string'||text.length>MAX_KML_BYTES||/<!DOCTYPE/i.test(text))throw Error('INVALID_KML');
  const doc=new DOMParser().parseFromString(text,'application/xml');
  if(doc.getElementsByTagNameNS('*','parsererror').length||doc.documentElement?.localName!=='kml')throw Error('INVALID_KML');
  const points=[];
  for(const pm of doc.getElementsByTagNameNS('*','Placemark')){
    const name=directText(pm,'name');if(!name)continue;
    for(const point of pm.getElementsByTagNameNS('*','Point')){
      const coords=directText(point,'coordinates').split(/\s+/)[0].split(',').map(x=>x.trim()?Number(x):NaN);
      if(coords.length<2||!validCoord(coords[1],coords[0]))continue;
      const altitude=directText(point,'altitudeMode')==='absolute'&&coords.length>2?coords[2]:null;
      points.push({name,latitude:coords[1],longitude:coords[0],altitude});
      if(points.length>MAX_IMPORT_POINTS*4)throw Error('TOO_MANY_POINTS');
    }
  }
  return points;
}
export async function readKmlArchive(buffer){
  if(buffer.byteLength>MAX_KML_BYTES)throw Error('FILE_TOO_LARGE');
  const v=new DataView(buffer);let end=-1;
  for(let i=buffer.byteLength-22;i>=Math.max(0,buffer.byteLength-65557);i--)if(v.getUint32(i,true)===0x06054b50&&i+22+v.getUint16(i+20,true)===buffer.byteLength){end=i;break}
  if(end<0||v.getUint16(end+4,true)!==0||v.getUint16(end+6,true)!==0)throw Error('INVALID_KMZ');
  const count=v.getUint16(end+10,true);let offset=v.getUint32(end+16,true);const entries=[];
  if(count>1000)throw Error('INVALID_KMZ');
  for(let i=0;i<count;i++){
    if(offset+46>end||v.getUint32(offset,true)!==0x02014b50)throw Error('INVALID_KMZ');
    const flags=v.getUint16(offset+8,true),method=v.getUint16(offset+10,true),compressed=v.getUint32(offset+20,true),uncompressed=v.getUint32(offset+24,true),nameLen=v.getUint16(offset+28,true),extraLen=v.getUint16(offset+30,true),commentLen=v.getUint16(offset+32,true),local=v.getUint32(offset+42,true);
    if(offset+46+nameLen+extraLen+commentLen>end)throw Error('INVALID_KMZ');
    const name=new TextDecoder().decode(new Uint8Array(buffer,offset+46,nameLen));
    if(/\.kml$/i.test(name))entries.push({name,flags,method,compressed,uncompressed,local});
    offset+=46+nameLen+extraLen+commentLen;
  }
  const entry=entries.find(x=>/(^|\/)doc\.kml$/i.test(x.name))||entries[0];
  if(!entry||entry.flags&1||![0,8].includes(entry.method)||entry.uncompressed>MAX_KML_BYTES||entry.local+30>end||v.getUint32(entry.local,true)!==0x04034b50)throw Error('INVALID_KMZ');
  const from=entry.local+30+v.getUint16(entry.local+26,true)+v.getUint16(entry.local+28,true);
  if(from+entry.compressed>end)throw Error('INVALID_KMZ');
  const compressed=new Uint8Array(buffer,from,entry.compressed);
  if(entry.method===0){if(entry.compressed!==entry.uncompressed)throw Error('INVALID_KMZ');return new TextDecoder().decode(compressed)}
  const reader=new Blob([compressed]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
  const parts=[];let total=0;while(true){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>MAX_KML_BYTES||total>entry.uncompressed){await reader.cancel();throw Error('FILE_TOO_LARGE')}parts.push(value)}
  if(total!==entry.uncompressed)throw Error('INVALID_KMZ');return new TextDecoder().decode(await new Blob(parts).arrayBuffer());
}
export async function importTakeoffs(file){
  if(!file||file.size>MAX_KML_BYTES)throw Error('FILE_TOO_LARGE');
  const text=/\.kmz$/i.test(file.name)?await readKmlArchive(await file.arrayBuffer()):/\.kml$/i.test(file.name)?await file.text():null;
  if(text===null)throw Error('INVALID_KML');
  return qualifyImportedPoints(pointsFromKml(text),file.name);
}
