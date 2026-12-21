"""Convert Overpass snapshots to an attributed separate ODbL catalog."""
import argparse,json,re,pathlib
p=argparse.ArgumentParser();p.add_argument('output');p.add_argument('snapshots',nargs='+',help='ISO=path');a=p.parse_args();out=[];metadata=[]
for arg in a.snapshots:
 iso,fn=arg.split('=',1);j=json.loads(pathlib.Path(fn).read_text());metadata.append({'country':iso,'sourceTimestamp':j.get('osm3s',{}).get('timestamp_osm_base'),'rawCount':len(j['elements'])})
 for x in j['elements']:
  t=x.get('tags',{});kind=t.get('free_flying:site');
  if kind not in ('takeoff','landing') or t.get('free_flying:paragliding')=='no':continue
  q=x.get('center',x);lat,lon=q.get('lat'),q.get('lon');
  if not isinstance(lat,(float,int)) or not isinstance(lon,(float,int)):continue
  alt=t.get('ele','');alt=float(alt) if re.fullmatch(r'\d+(?:\.\d+)?',alt) else None
  name=t.get('name') or t.get('name:en') or ''
  out.append({'id':f"{x['type']}/{x['id']}",'kind':kind,'country':iso,'latitude':round(lat,6),'longitude':round(lon,6),'name':name[:160],'altitude':alt,'orientation':t.get('free_flying:site_orientation','')[:80],'paragliding':t.get('free_flying:paragliding','unknown')=='yes','access':t.get('access','')[:80],'official':t.get('free_flying:official','')[:80]})
pathlib.Path(a.output).write_text(json.dumps({'license':'ODbL 1.0','attribution':'© OpenStreetMap contributors','source':'https://www.openstreetmap.org/copyright','metadata':metadata,'points':out},ensure_ascii=False,separators=(',',':'))+'\n')
