"""Generate limited, attributed paragliding datasets from authorised KMZ exports.
Exclude non-flight reference points from the takeoff/landing catalogues, and do
not copy embedded media, contact numbers or unrelated personal flight anecdotes.
"""
import json, math, re, sys, zipfile, xml.etree.ElementTree as ET
from pathlib import Path
from html.parser import HTMLParser
NS={'k':'http://www.opengis.net/kml/2.2'}
class Plain(HTMLParser):
    def __init__(self):super().__init__();self.parts=[]
    def handle_data(self,d):self.parts.append(d)
    def handle_starttag(self,t,a):
        if t in ('br','p','div','li'):self.parts.append('\n')
def plain(value):
    h=Plain();h.feed(value or '')
    s=' '.join(''.join(h.parts).split())
    # Keep safety instructions but omit contact phone numbers from public derived catalogue.
    return re.sub(r'(?:\+33\s?|0)[1-9](?:[ .-]?\d{2}){4}\b','[contact dans la source]',s)[:1500]
def extract(file):
    with zipfile.ZipFile(file) as z:
        info=z.getinfo('doc.kml')
        if info.file_size>10_000_000:raise ValueError('KML oversized')
        root=ET.fromstring(z.read(info))
    title=root.findtext('.//k:Document/k:name',namespaces=NS)
    return title,root
def point(pm):
    co=pm.findtext('.//k:Point/k:coordinates',namespaces=NS)
    if not co:return None
    lon,lat=map(float,co.strip().split(',')[:2])
    if not (math.isfinite(lat) and math.isfinite(lon) and abs(lat)<=90 and abs(lon)<=180):return None
    name=' '.join(pm.findtext('k:name',default='',namespaces=NS).split())
    if not name:return None
    return lat,lon,name
def add(groups,pm,layer,source,kind):
    c=point(pm)
    if not c:return
    lat,lon,name=c
    key=(round(lat,5),round(lon,5),kind)
    raw=pm.findtext('k:description',default='',namespaces=NS)
    altitude=re.search(r'(?<!\d)(\d{3,4})\s*m\s*$',name,re.I)
    altitude=int(altitude[1]) if altitude and int(altitude[1])<=9000 else None
    p=groups.setdefault(key,{'latitude':lat,'longitude':lon,'names':[],'altitude':altitude,'routes':[],'source':source,'kind':kind})
    if name not in p['names']:p['names'].append(name)
    if p['altitude']!=altitude:p['altitude']=None
    # JL personal descriptions: only labelled flight-related fields. Auvergne
    # data contains practical and restriction notes; preserve plain text only.
    orient=re.search(r'Orientation décollage\s*:\s*([^<\n]+)',raw,re.I)
    ascent=re.search(r'Dénivelé montée\s*:\s*([^<\n]+)',raw,re.I)
    walk=re.search(r'Temps de marche\s*:\s*([^<\n]+)',raw,re.I)
    route={'name':name,'layer':layer,'orientation':orient[1].strip() if orient else '', 'ascent':ascent[1].strip() if ascent else '', 'walk':walk[1].strip() if walk else '', 'note':plain(raw) if source=='auvergne' else ''}
    if route not in p['routes']:p['routes'].append(route)
def read_jl(path):
    title,root=extract(path);groups={}
    for folder in root.findall('.//k:Folder',NS):
        layer=folder.findtext('k:name',default='',namespaces=NS)
        for pm in folder.findall('k:Placemark',NS):
            name=pm.findtext('k:name',default='',namespaces=NS)
            if not any(layer.startswith(x) for x in ('Vol-randos','Languedoc-Roussillon','Mes Vols Randos')):continue
            if re.search(r'\b(delta|ulm|paramoteur)\b',name,re.I):continue
            add(groups,pm,layer,'jl','takeoff')
    return list(groups.values())
def read_auvergne(path):
    title,root=extract(path);groups={}
    for folder in root.findall('.//k:Folder',NS):
        layer=folder.findtext('k:name',default='',namespaces=NS)
        for pm in folder.findall('k:Placemark',NS):
            style=pm.findtext('k:styleUrl',default='',namespaces=NS)
            if style.startswith('#icon-1838-') and layer.startswith('Décos'):kind='takeoff'
            elif style.startswith('#icon-1574-') and layer.startswith(('Attéros','Décos attéros')):kind='landing'
            elif style.startswith('#icon-1736-'):kind='beacon'
            elif style.startswith('#icon-1535-'):kind='webcam'
            else:continue
            add(groups,pm,layer,'auvergne',kind)
    return list(groups.values())
if __name__=='__main__':
    points=read_jl(sys.argv[1])+read_auvergne(sys.argv[2])
    dst=Path(__file__).resolve().parents[1]/'dist'/'extra-maps.json'
    dst.write_text(json.dumps(points,ensure_ascii=False,separators=(',',':'))+'\n')
    from collections import Counter
    print(Counter((a['source'],a['kind']) for a in points))
    print('JL imported rows',sum(len(p['routes']) for p in points if p['source']=='jl'))
