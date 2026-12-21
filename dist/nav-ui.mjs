import {SOURCES_LABELS} from './catalog.mjs';
import {validPoint,parseCoordinatePair,sourceParking,parkingCode,directionLinks,nearestLandingPoints,validPersonalParkings,walkingRouteURL,walkingGoogleURL,parseWalkingRoute} from './navigation.mjs';
import {tr,locale} from './i18n.mjs';
import {distance,fmt} from './engine.mjs';
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);
const coords=p=>p.latitude.toFixed(5)+', '+p.longitude.toFixed(5);
const a=(url,label,cls='')=>url?'<a class="'+cls+'" href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(label)+'</a>':'';
const safeSource=url=>typeof url==='string'&&/^https?:\/\//.test(url)?url.trim():null;
const text=x=>esc(tr(x));
export function createNavigation({map,L,getSite,getLandings,getPerimeter,getMode,render,fit,requestJSON,landingStatus}){
 const restricted=p=>['interdit','non_praticable_temporaire','interdit_sauf_autorisation','actif_autorisation_systematique_requise'].includes(p.status);
 const landingLayer=L.layerGroup().addTo(map),parkingLayer=L.layerGroup().addTo(map),walkingLayer=L.layerGroup().addTo(map);
 let focused=false,showAll=false,pickKind=null,walk=null,walkRequest=0,walkMessage='',walkBusy=false,personal={};
 const resolved=new Map(),resolving=new Set(),failed=new Set();
 try{personal=validPersonalParkings(JSON.parse(localStorage.getItem('paraglidingscout-parking')||'{}'))}catch{}
 const current=()=>getSite();
 const nearby=()=>{const s=current();return s?nearestLandingPoints(s,getLandings(),distance,5):[]};
 const stored=s=>personal[String(s.suid)]||{};
 const personalLabel=k=>k==='landing'?tr('Parking atterrissage personnel'):tr('Parking départ randonnée personnel');
 const pointFor=r=>sourceParking(r.parking)||resolved.get(parkingCode(r.parking))||null;
 const sourceRoutes=s=>(s.routes||[]).filter(r=>r.parking);
 function links(p){const l=directionLinks(p);return l?'<div class="gps-actions">'+a(l.google,'Google Maps','gps-link google')+a(l.waze,'Waze','gps-link waze')+'</div>':''}
 function mapButton(p){return '<button class="textbtn gps-locate" data-lat="'+p.latitude+'" data-lon="'+p.longitude+'">'+text('Voir sur la carte')+'</button>'}
 function landingName(p){return p.toponym||tr('Atterrissage')}
 function landingSource(p){return (p.sources||[]).map(x=>tr(SOURCES_LABELS[x.source]||x.source)).filter((x,i,a)=>a.indexOf(x)===i).join(' · ')||(p.externalSource?tr('Source externe non vérifiée'):'FFVL')}
 function landingBody(p,d=null,button=true){return '<article class="gps-card landing-card '+(restricted(p)?'restricted-landing':'')+'"><div class="gps-title"><span class="gps-symbol landing-symbol">↓</span><div><strong>'+esc(landingName(p))+'</strong><span class="meta">'+esc(landingSource(p))+(d!==null?' · '+fmt(d,1)+' km '+text('à vol d’oiseau'):'')+'</span></div></div><p class="meta">'+esc(landingStatus(p))+'</p>'+((current()?.linkedLandingIds||[]).includes(p.suid)?'<p class="meta">'+text('Association déclarée par le club')+'</p>':'')+(restricted(p)?'<p class="notice badnotice">'+text('Accès pour inspection uniquement : statut interdit ou autorisation requise.')+'</p>':'')+((p.routes||[]).filter(r=>r.note).map(r=>'<p class="notice">'+esc(r.note)+'</p>').join(''))+'<code class="gps-coord">'+coords(p)+'</code>'+links(p)+(button?mapButton(p):'')+(!p.externalSource?a('https://intranet.ffvl.fr/terrain/'+p.suid,tr('Fiche FFVL'),'gps-source'):'')+'</article>'}
 function parkBody(p,name,s,kind='source',button=true){return '<article class="gps-card parking-card"><div class="gps-title"><span class="gps-symbol parking-symbol">P</span><div><strong>'+esc(name)+'</strong><span class="meta">'+text(kind==='source'?'Parking déclaré par la carte, usage à confirmer':'Point personnel, non vérifié')+'</span></div></div><code class="gps-coord">'+coords(p)+'</code>'+links(p)+(button?mapButton(p):'')+(button&&(kind==='source'||kind==='start')?'<div class="gps-actions"><button class="secondary calc-walk" data-lat="'+p.latitude+'" data-lon="'+p.longitude+'">'+text('Calculer la marche')+'</button>'+a(walkingGoogleURL(p,s),tr('À pied sur Google Maps'),'gps-link')+'</div>':'')+(kind!=='source'&&button?'<button class="textbtn remove-parking" data-kind="'+kind+'">'+text('Retirer ce parking')+'</button>':'')+'</article>'}
 function popupMarker(layer,p,label,kind,html){const icon=L.divIcon({className:'nav-marker '+kind+'-marker',html:'<span aria-hidden="true">'+(kind==='parking'?'P':'↓')+'</span>',iconSize:[29,29],iconAnchor:[14,14]});const mk=L.marker([p.latitude,p.longitude],{icon,keyboard:true,title:label,alt:label,bubblingMouseEvents:false,zIndexOffset:kind==='parking'?500:200});mk.on('add',()=>{mk.getElement()?.setAttribute('aria-label',label)});mk.bindTooltip(esc(label));mk.bindPopup(html,{maxWidth:330});layer.addLayer(mk)}
 function parkingPoints(s){return [...sourceRoutes(s).map(r=>({name:r.name,point:pointFor(r),kind:'source'})),...Object.entries(stored(s)).map(([k,p])=>({name:personalLabel(k),point:p,kind:k}))].filter(x=>validPoint(x.point))}
 function renderMap(){
  landingLayer.clearLayers();parkingLayer.clearLayers();walkingLayer.clearLayers();
  const s=current(),near=nearby();
  let lands=showAll?getLandings().filter(p=>validPoint(p)&&getPerimeter(p)):near.filter(x=>x.distanceKm<=10).map(x=>x.point);
  if(focused&&s&&showAll)lands=lands.filter(p=>distance(s,p)<=25);
  for(const p of lands)popupMarker(landingLayer,p,tr('Atterrissage')+' · '+landingName(p),'landing',landingBody(p,s?distance(s,p):null,false));
  if(!s)return;
  for(const q of parkingPoints(s))popupMarker(parkingLayer,q.point,tr('Parking')+' · '+q.name,'parking',parkBody(q.point,q.name,s,q.kind,false));
  if(walk?.site===s.suid){walkingLayer.addLayer(L.geoJSON(walk.geometry,{style:{color:'#bb6b21',weight:5,opacity:.9,dashArray:'8 5'}}))}
 }
 function fitPoints(){const s=current();return s?[s,...parkingPoints(s).map(x=>x.point),...nearby().filter(x=>x.distanceKm<=5).map(x=>x.point)]:[]}
 function focus(){focused=true;pickKind=null;map.getContainer().style.cursor='';walk=null;walkRequest++;walkBusy=false;walkMessage='';$('workspace').classList.add('focused');$('exitFocus').hidden=false;map.closePopup()}
 function exit(){focused=false;pickKind=null;map.getContainer().style.cursor='';walk=null;walkRequest++;walkBusy=false;walkMessage='';$('workspace').classList.remove('focused');$('exitFocus').hidden=true;map.closePopup()}
 async function resolveSiteParkings(s){
  const codes=[...new Set(sourceRoutes(s).map(r=>parkingCode(r.parking)).filter(c=>c&&!sourceParking('https://goo.gl/maps/'+c)&&!resolved.has(c)&&!resolving.has(c)&&!failed.has(c)))];
  if(!codes.length)return;
  for(const code of codes)resolving.add(code);
  await Promise.all(codes.map(async code=>{try{const p=await requestJSON('/api/parking?code='+encodeURIComponent(code),9000);if(validPoint(p))resolved.set(code,p);else failed.add(code)}catch{failed.add(code)}finally{resolving.delete(code)}}));
  if(current()?.suid===s.suid){render();if(focused)fit(fitPoints())}
 }
 function panel(s){
  const near=nearby(),uses=stored(s),routes=sourceRoutes(s);
  return '<section id="siteAccess" class="nav-section"><h4>'+text('Préparer les accès')+'</h4><p class="meta">'+text('Vérifie d’abord l’atterrissage, les accès routiers et le stationnement autorisé. Les coordonnées du terrain ne sont pas celles d’un parking.')+'</p><div class="gps-section-title">'+text('Atterrissages référencés proches')+'</div><p class="meta">'+text('La proximité ne confirme pas l’association au décollage ni le droit d’atterrir.')+'</p>'+(near.length?near.map(({point,distanceKm})=>landingBody(point,distanceKm)).join(''):'<p>'+text('Aucun atterrissage référencé.')+'</p>')+'<div class="gps-section-title">'+text('Parkings & départ de randonnée')+'</div>'+routes.map(r=>{const p=pointFor(r),c=parkingCode(r.parking);return p?parkBody(p,r.name,s):'<article class="gps-card parking-card"><strong>'+esc(r.name)+'</strong><p class="meta">'+text(c&&resolving.has(c)?'Recherche des coordonnées GPS…':'Coordonnées du parking non confirmées.')+'</p>'+a(safeSource(r.parking),tr('Parking Google Maps (source)'),'gps-link google')+'</article>'}).join('')+Object.entries(uses).map(([k,p])=>parkBody(p,personalLabel(k),s,k)).join('')+(!routes.length&&!Object.keys(uses).length?'<p>'+text('Aucun parking confirmé dans la source. Ajoute ton propre point GPS.')+'</p>':'')+'<div class="personal-parking"><label>'+text('Ajouter un parking personnel')+'<select id="parkingKind"><option value="landing">'+text('Parking atterrissage')+'</option><option value="start">'+text('Parking départ randonnée')+'</option></select></label><div class="parking-form"><input id="parkingGPS" aria-label="'+text('Latitude, longitude')+'" placeholder="42.48678, 2.11372"><button class="secondary" id="saveParking">'+text('Enregistrer')+'</button></div><button class="secondary" id="pickParking">'+text('Choisir sur la carte')+'</button><p class="meta" id="parkingMessage" role="status">'+(pickKind?text('Clique sur le parking souhaité sur la carte.'):'')+'</p></div><div id="walkOutput" role="status">'+walkHtml()+'</div><p class="meta">'+text('Le point de repère GPS du décollage :')+' <code class="gps-coord">'+coords(s)+'</code></p></section>'
 }
 function walkHtml(){
  if(walkBusy)return '<p>'+text('Calcul de l’accès pédestre…')+'</p>';
  if(walk&&current()?.suid===walk.site)return '<div class="notice"><b>'+text('Itinéraire IGN indicatif')+'</b><p>'+[walk.distanceKm===null?'':fmt(walk.distanceKm,1)+' km',walk.durationMin===null?'':fmt(walk.durationMin)+' min'].filter(Boolean).join(' · ')+'</p>'+text('Tracé réseau, pas un topo de montagne validé. Vérifie le relief, l’accès, les conditions et le risque d’avalanche.')+'</div>';
  return walkMessage?'<p class="notice">'+esc(walkMessage)+'</p>':''
 }
 function save(kind,p){const s=current();if(!s||!validPoint(p))return false;personal[String(s.suid)]={...stored(s),[kind]:p};try{localStorage.setItem('paraglidingscout-parking',JSON.stringify(personal))}catch{}pickKind=null;render();if(focused)fit(fitPoints());return true}
 function clear(kind){const s=current();if(!s)return;delete personal[String(s.suid)]?.[kind];try{localStorage.setItem('paraglidingscout-parking',JSON.stringify(personal))}catch{}walk=null;walkRequest++;render()}
 async function calculateWalk(p){
  const s=current();if(!s)return;const id=s.suid,token=++walkRequest;walkBusy=true;walk=null;walkMessage='';render();
  try{const data=await requestJSON(walkingRouteURL(p,s),20000),parsed=parseWalkingRoute(data);
   if(token!==walkRequest||current()?.suid!==id)return;
   if(!parsed)throw Error('NO_ROUTE');
   const a=parsed.geometry.coordinates[0],b=parsed.geometry.coordinates.at(-1);
   if(distance(p,{latitude:a[1],longitude:a[0]})>.25||distance(s,{latitude:b[1],longitude:b[0]})>.25)throw Error('ENDPOINT_TOO_FAR');
   walk={...parsed,site:id};map.fitBounds(L.geoJSON(walk.geometry).getBounds(),{padding:[40,40],maxZoom:15});
  }catch{if(token===walkRequest)walkMessage=tr('Aucun itinéraire pédestre fiable fourni par le réseau. Consulte le topo et n’utilise pas un tracé direct improvisé.')}
  finally{if(token===walkRequest){walkBusy=false;render()}}
 }
 function bind(){
  $('detail').querySelectorAll('.gps-locate').forEach(b=>b.onclick=()=>map.setView([+b.dataset.lat,+b.dataset.lon],Math.max(map.getZoom(),15)));
  $('detail').querySelectorAll('.calc-walk').forEach(b=>b.onclick=()=>calculateWalk({latitude:+b.dataset.lat,longitude:+b.dataset.lon}));
  $('detail').querySelectorAll('.remove-parking').forEach(b=>b.onclick=()=>clear(b.dataset.kind));
  $('saveParking').onclick=()=>{const p=parseCoordinatePair($('parkingGPS').value);if(!p){$('parkingMessage').textContent=tr('Saisis une latitude et une longitude valides.');return}save($('parkingKind').value,p)};
  $('pickParking').onclick=()=>{pickKind=$('parkingKind').value;$('parkingMessage').textContent=tr('Clique sur le parking souhaité sur la carte.');map.getContainer().style.cursor='crosshair'};
 }
 function mapClick(e){if(!pickKind)return false;const k=pickKind;map.getContainer().style.cursor='';save(k,{latitude:e.latlng.lat,longitude:e.latlng.lng});return true}
 $('toggleLandings').onclick=()=>{showAll=!showAll;$('toggleLandings').setAttribute('aria-pressed',String(showAll));$('toggleLandings').classList.toggle('active',showAll);renderMap()};
 return {focus,exit,focused:()=>focused,renderMap,panel,bind,fitPoints,resolveSiteParkings,mapClick,calculateWalk};
}
