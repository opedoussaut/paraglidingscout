import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {includeSiteForMode,externalPoint,qualifyImportedPoints,sharedPyrenees,partitionImports,mergeImportedPoints,compareWithFFVL,avalancheGate,AVALANCHE_SOURCES} from './dist/hike-catalog.mjs';
import {tr} from './dist/i18n.mjs';
const catalog=JSON.parse(readFileSync(new URL('./dist/hike-pyrenees.json',import.meta.url)));
test('hike & fly ignores the FFVL convention mask, site and cross retain it',()=>{
  const s={status:'actif',convention_type:'pas_de_convention',walkVerified:true};
  assert.equal(includeSiteForMode(s,'hike',true),true);
  assert.equal(includeSiteForMode(s,'site',true),false);
  assert.equal(includeSiteForMode(s,'cross',true),false);
  assert.equal(includeSiteForMode({...s,walkVerified:false},'hike',true),false);
});
test('public source has 209 distinct coordinates and preserves all 211 access records',()=>{
  const sites=sharedPyrenees(catalog);
  assert.equal(sites.length,209);
  assert.equal(sites.reduce((n,s)=>n+s.routes.length,0),211);
  assert.equal(new Set(sites.map(s=>s.suid)).size,209);
  assert.ok(sites.every(s=>externalPoint(s)&&s.suid<0&&s.sourceUrl&&s.convention_type==='etat_conventionnement_inconnu'));
  assert.ok(sites.every(s=>includeSiteForMode(s,'hike',true)&&!includeSiteForMode(s,'site',false)));
  const fourcat=sites.find(s=>s.toponym.includes('Mont Fourcat (nord)'));
  assert.equal(fourcat.routes.length,2);
  assert.equal(fourcat.altitude,2001);
  assert.equal(fourcat.routes[0].ascent,'1000 m');
  assert.equal(partitionImports(sites,[fourcat]).length,0);
});
test('personal import validates coordinates and does not invent altitude or wind',()=>{
  const p={name:'Point',latitude:42,longitude:1};
  const items=qualifyImportedPoints([p,p,{...p,latitude:NaN},{...p,name:''}], 'test.kml');
  assert.equal(items.length,1);assert.equal(items[0].altitude,null);assert.equal(items[0].wind_orientations_ok,null);
  assert.equal(mergeImportedPoints(items,items).length,1);
  assert.equal(compareWithFFVL(items,[{latitude:42.0001,longitude:1}]),1);
});
test('hike weather cannot show positive without evaluated avalanche danger',()=>{
  const r={kind:'good',hours:3,score:300,reason:'Weather'};
  assert.equal(avalancheGate(r,'hike').kind,'warn');
  assert.equal(avalancheGate(r,'hike').hours,3);
  assert.equal(avalancheGate(r,'site'),r);
  assert.equal(avalancheGate({...r,kind:'bad'},'hike').kind,'bad');
  assert.equal(AVALANCHE_SOURCES.length,4);
  for(const lang of ['en','es'])assert.notEqual(tr('Risque d’avalanche non évalué',lang),'Risque d’avalanche non évalué');
});
test('landing contains 3 flight choices and avalanche sources only in explore',()=>{
  const html=readFileSync(new URL('./dist/index.html',import.meta.url),'utf8');
  for(const mode of ['site','hike','cross'])assert.match(html,new RegExp('data-launch-mode="'+mode+'"'));
  assert.match(html,/id="avalanchePanel"[^>]+hidden/);
  assert.match(html,/href="favicon.svg"/);
  for(const lang of ['en','es'])assert.notEqual(tr('De la montagne à l’horizon.',lang),'De la montagne à l’horizon.');
});
