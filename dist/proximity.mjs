import {tr} from './i18n.mjs';
import {distance} from './engine.mjs';
export const GEO_BASE='https://data.geopf.fr/geocodage/search';
export const ISO_BASE='https://data.geopf.fr/navigation/isochrone';
export function geocodeURL(q){return GEO_BASE+'?'+new URLSearchParams({q,limit:'6'});}
export function isochroneURL(origin,kind,value){
 const isTime=kind==='time';
 if(!['time','road'].includes(kind)||!Number.isFinite(value)||value<=0||(!isTime&&value>50)|| (isTime&&value>240))throw Error(tr('Périmètre hors limites'));
 return ISO_BASE+'?'+new URLSearchParams({resource:'bdtopo-valhalla',point:origin.longitude+','+origin.latitude,direction:'departure',costType:isTime?'time':'distance',costValue:String(value*(isTime?60:1000)),profile:'car',timeUnit:'second',distanceUnit:'meter',geometryFormat:'geojson',crs:'EPSG:4326'});
}
export function addresses(data){return (data?.features||[]).filter(f=>f.geometry?.type==='Point'&&f.geometry.coordinates.length>=2&&f.geometry.coordinates.slice(0,2).every(Number.isFinite)&&typeof f.properties?.label==='string').map(f=>({label:f.properties.label,longitude:f.geometry.coordinates[0],latitude:f.geometry.coordinates[1]}))}
export function validOrigin(o){return !!o&&typeof o.label==='string'&&Number.isFinite(o.latitude)&&Math.abs(o.latitude)<=90&&Number.isFinite(o.longitude)&&Math.abs(o.longitude)<=180}
function ringContains([x,y],ring){
 let inside=false;
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){const [xi,yi]=ring[i],[xj,yj]=ring[j];const cross=(x-xi)*(yj-yi)-(y-yi)*(xj-xi);
 if(Math.abs(cross)<1e-10&&x>=Math.min(xi,xj)-1e-10&&x<=Math.max(xi,xj)+1e-10&&y>=Math.min(yi,yj)-1e-10&&y<=Math.max(yi,yj)+1e-10)return true;
 if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)inside=!inside;
 }
 return inside;
}
function polyContains(point,polygon){return polygon.length>0&&ringContains(point,polygon[0])&&!polygon.slice(1).some(ring=>ringContains(point,ring))}
export function validGeometry(g){const point=p=>Array.isArray(p)&&p.length>=2&&p.slice(0,2).every(Number.isFinite);const ring=r=>Array.isArray(r)&&r.length>=4&&r.every(point);const poly=p=>Array.isArray(p)&&p.length>0&&p.every(ring);return !!g&&(g.type==='Polygon'&&poly(g.coordinates)||g.type==='MultiPolygon'&&Array.isArray(g.coordinates)&&g.coordinates.length>0&&g.coordinates.every(poly))}
export function contains(geometry,latitude,longitude){const p=[longitude,latitude];return geometry.type==='Polygon'?polyContains(p,geometry.coordinates):geometry.type==='MultiPolygon'&&geometry.coordinates.some(poly=>polyContains(p,poly))}
export function withinPerimeter(site,perimeter){return !perimeter||(perimeter.kind==='radius'?distance(perimeter.origin,site)<=perimeter.value:contains(perimeter.geometry,site.latitude,site.longitude))}
export function perimeterText(kind,value){return kind==='time'?Math.floor(value/60)+' h '+(value%60?String(value%60).padStart(2,'0'):'')+tr(' en voiture'):kind==='road'?value+tr(' km par la route'):value+tr(' km à vol d’oiseau')}
