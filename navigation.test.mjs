import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {googleDestination,sourceParking,directionLinks,parkingCode,parseCoordinatePair,nearestLandingPoints,validPersonalParkings,walkingRouteURL,parseWalkingRoute} from './dist/navigation.mjs';
import {verticalRows,VERTICAL_VARS} from './dist/vertical.mjs';
import {sharedExtra,includeSiteForMode,sharedPyrenees} from './dist/hike-catalog.mjs';
import {distance} from './dist/engine.mjs';
const catalog=JSON.parse(readFileSync(new URL('./dist/extra-maps.json',import.meta.url)));
test('navigate to actual destination, not camera centre',()=>{
 assert.deepEqual(googleDestination('https://www.google.com/maps/place/X/@43.0585705,0.646445,1246m/data=!3m1!1e3!4m6!3m5!1s0x0:0x0!7e2!8m2!3d43.0565881!4d0.6482081'),{latitude:43.0565881,longitude:0.6482081});
 assert.equal(googleDestination('https://www.google.com/maps/@43,2,14z'),null);
 assert.equal(googleDestination('https://bad.example/maps?q=42,2'),null);
 assert.equal(googleDestination('https://www.google.com/maps/%ZZ'),null);
 assert.equal(parkingCode('https://goo.gl/maps/MMRVsYZm8ozNTHny5'),'MMRVsYZm8ozNTHny5');
 const p=sourceParking('https://goo.gl/maps/MMRVsYZm8ozNTHny5');
 assert.equal(p.latitude,42.4867778);assert.equal(p.longitude,2.1137222);
 assert.equal(new URL(directionLinks(p).google).searchParams.get('destination'),'42.4867778,2.1137222');
 assert.equal(new URL(directionLinks(p).waze).searchParams.get('ll'),'42.4867778,2.1137222');
});
test('GPS parking points validate bounds and remain distinct',()=>{
 assert.deepEqual(parseCoordinatePair('42.123, 2.45'),{latitude:42.123,longitude:2.45});assert.equal(parseCoordinatePair('999, 2'),null);
 const obj=validPersonalParkings({1:{landing:{latitude:42,longitude:1},start:{latitude:42.1,longitude:1.1}},2:{landing:{latitude:NaN,longitude:0}}});assert.equal(Object.keys(obj).length,1);assert.notDeepEqual(obj[1].landing,obj[1].start);
});
test('nearest reference landings sorted by actual distance, not assumed pairing',()=>{
 const s={latitude:42,longitude:2};const a={latitude:42.1,longitude:2,suid:1},b={latitude:42.01,longitude:2,suid:2};
 assert.equal(nearestLandingPoints(s,[a,b],distance)[0].point.suid,2);
});
test('walking route uses pedestrian network only and rejects malformed geometry',()=>{
 const p={latitude:42,longitude:2},q={latitude:42.03,longitude:2.02};
 const url=new URL(walkingRouteURL(p,q));assert.equal(url.searchParams.get('profile'),'pedestrian');assert.equal(url.searchParams.get('start'),'2,42');
 assert.equal(parseWalkingRoute({geometry:{type:'LineString',coordinates:[[2,42],[2.02,42.03]]},distance:3,duration:50}).distanceKm,3);
 assert.equal(parseWalkingRoute({geometry:{type:'LineString',coordinates:[[2,999],[2.02,42.03]]}}),null);
});
test('new map points separated by source and type; no duplicate IDs',()=>{
 const sites=sharedExtra(catalog);const counts={};
 for(const s of sites)counts[s.sharedSource+':'+s.kind]=(counts[s.sharedSource+':'+s.kind]||0)+1;
 assert.deepEqual(counts,{'jl:takeoff':403,'auvergne:takeoff':71,'auvergne:landing':62,'auvergne:beacon':29,'auvergne:webcam':23});
 const combined=[...sharedPyrenees(JSON.parse(readFileSync(new URL('./dist/hike-pyrenees.json',import.meta.url)))),...sites];
 assert.equal(new Set(combined.map(s=>s.suid)).size,combined.length);
 const a=sites.find(s=>s.sharedSource==='auvergne'&&s.kind==='takeoff');
 assert.equal(includeSiteForMode(a,'site',true),false);assert.equal(includeSiteForMode(a,'site',false),true);
 assert.equal(includeSiteForMode(sites.find(s=>s.sharedSource==='jl'),'site',false),false);
});
test('pressure level selection uses actual geopotential height each hour',()=>{
 const weather={elevation:1500,hourly:{time:['2026-12-26T12:00','2026-12-26T13:00'],geopotential_height_850hPa:[1450,1550],wind_speed_850hPa:[10,14],wind_direction_850hPa:[270,290],geopotential_height_900hPa:[1000,1050],wind_speed_900hPa:[6,7],wind_direction_900hPa:[180,200],geopotential_height_800hPa:[1900,1920],wind_speed_800hPa:[20,22],wind_direction_800hPa:[300,320],wind_speed_10m:[8,9],wind_gusts_10m:[12,15],wind_direction_10m:[180,220]}};
 const rows=verticalRows(weather,'2026-12-26',1500);
 assert.equal(rows[0].below.level,850);assert.equal(rows[0].above.level,800);assert.equal(rows[1].below.level,900);assert.equal(rows[1].above.level,850);
 assert.ok(VERTICAL_VARS.includes('geopotential_height_850hPa'));
});
test('parking endpoint only accepts listed short-link codes',async()=>{
 const {GET}=await import('./api/parking.js');
 let r=await GET(new Request('https://example.test/api/parking?code=MMRVsYZm8ozNTHny5'));assert.equal(r.status,200);assert.equal((await r.json()).latitude,42.4867778);
 r=await GET(new Request('https://example.test/api/parking?code=https://evil.example'));assert.equal(r.status,404);
});
