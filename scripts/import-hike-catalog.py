"""Generate a public, attributed takeoff catalogue from an authorised My Maps export.
Usage: python scripts/import-hike-catalog.py path.kml
Only the master takeoff layer is used; repeated thematic layers are ignored.
"""
import json, math, re, sys, xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import urlparse
NS={'k':'http://www.opengis.net/kml/2.2'}
def safe_url(value):
    return value if urlparse(value or '').scheme in ('https','http') and urlparse(value).netloc else ''
def metres(value):
    m=re.fullmatch(r'\s*(\d+(?:[.,]\d+)?)\s*m\s*',value or '')
    return float(m[1].replace(',','.')) if m else None
def extract(file):
    root=ET.parse(file)
    master=next(f for f in root.findall('.//k:Folder',NS) if f.findtext('k:name',namespaces=NS)=='Tous les décos')
    groups={}
    for pm in master.findall('k:Placemark',NS):
        name=pm.findtext('k:name',namespaces=NS)
        lon,lat=map(float,pm.findtext('k:Point/k:coordinates',namespaces=NS).strip().split(',')[:2])
        if not name or not (math.isfinite(lat) and math.isfinite(lon) and abs(lat)<=90 and abs(lon)<=180): raise ValueError('Invalid point')
        data={x.get('name'):x.findtext('k:value',namespaces=NS) or '' for x in pm.findall('k:ExtendedData/k:Data',NS)}
        key=(round(lat,5),round(lon,5))
        point=groups.setdefault(key,{'latitude':lat,'longitude':lon,'names':[],'altitude':metres(data.get('Altitude du déco')),'routes':[]})
        if name not in point['names']: point['names'].append(name)
        if point['altitude']!=metres(data.get('Altitude du déco')): point['altitude']=None
        route={'name':name,'orientation':data.get('Orient.',''),'ascent':data.get('Déniv. De marche',''),'parking':safe_url(data.get('Lien parking')),'topo':safe_url(data.get('Lien topo')),'shuttle':data.get('Rotation en voiture ?','')}
        if route not in point['routes']: point['routes'].append(route)
    return list(groups.values())
if __name__=='__main__':
    points=extract(sys.argv[1])
    path=Path(__file__).resolve().parents[1]/'dist'/'hike-pyrenees.json'
    path.write_text(json.dumps(points,ensure_ascii=False,separators=(',',':'))+'\n')
    print(f'{len(points)} distinct takeoff coordinates; {sum(len(p["routes"]) for p in points)} route records')
