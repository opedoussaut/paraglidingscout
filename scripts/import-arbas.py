"""Import the publicly authorised Arbas club map: local study layers only."""
import argparse, html, json, re, zipfile, xml.etree.ElementTree as ET
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('kmz');p.add_argument('output');args=p.parse_args()
ns={'k':'http://www.opengis.net/kml/2.2'}
def plain(s):
 return ' '.join(html.unescape(re.sub(r'<[^>]*>',' ',s or '')).split())
def coordinates(t):
 return [[round(float(v.split(',')[1]),6),round(float(v.split(',')[0]),6)] for v in t.split() if len(v.split(','))>=2]
with zipfile.ZipFile(args.kmz) as z: root=ET.fromstring(z.read('doc.kml'))
features=[]
for m in root.findall('.//k:Placemark',ns):
 name=plain(m.findtext('k:name','',ns));desc=plain(m.findtext('k:description','',ns))
 if re.match(r'^\d+\s*-',name) or name=='Percno':
  kind='wildlife' if name=='Percno' else 'support' if name.startswith(('15-','17-')) else 'thermal'
  for g in m.findall('.//k:Polygon',ns):
   rings=[coordinates(c.text or '') for c in g.findall('.//k:LinearRing/k:coordinates',ns)]
   if rings and all(len(r)>=4 for r in rings):features.append({'name':name,'kind':kind,'geometry':'polygon','coordinates':rings,'description':desc})
 elif name in ['Le Planot','Cornudère.','Le Relais','Piscatelle','Atterrissage.'] and desc and m.find('k:Point',ns) is not None and not desc.startswith('Au nord'):
  coord=coordinates(m.findtext('k:Point/k:coordinates','',ns));
  if coord:features.append({'name':name,'kind':'landing' if name=='Atterrissage.' else 'takeoff','geometry':'point','coordinates':coord[0],'description':desc})
# Historical lines are deliberately not published as usable routes.
assert sum(f['geometry']=='polygon' for f in features)==18
Path(args.output).write_text(json.dumps({'source':'Club Profil Arbas','sourceUrl':'https://sites.google.com/site/clubprofil/sites-de-vols/carte-de-vol-arbas','features':features},ensure_ascii=False,separators=(',',':'))+'\n')
