"""Deterministic original PBR marble / bronze maps embedded into six GLBs; no downloads."""
from PIL import Image
import math,random,io,json,struct,hashlib,pathlib
root=pathlib.Path('public/assets/models');out=root/'textures';out.mkdir(exist_ok=True)
def maps(kind):
 random.seed(219 if kind=='marble' else 741);n=128;heights=[];diff=Image.new('RGB',(n,n));rough=Image.new('RGB',(n,n));normal=Image.new('RGB',(n,n))
 for y in range(n):
  row=[]
  for x in range(n):
   noise=random.random();wave=math.sin(x*.085+y*.047+math.sin(y*.15)*.8+math.sin(x*.09)*.5);vein=math.exp(-abs(wave)*18);row.append(vein*.12+noise*.02)
   if kind=='marble':
    base=230+noise*12-vein*34;diff.putpixel((x,y),(int(base+3),int(base),int(base-8)));rr=int(175+noise*30+vein*20);rough.putpixel((x,y),(255,rr,5))
   else:
    pat=max(0,math.sin(x*.13+y*.08+math.sin(y*.12))*math.sin(y*.14-x*.07));a=pat**3;diff.putpixel((x,y),(int(168+noise*25-a*105),int(121+noise*23-a*22),int(62+noise*17+a*20)));rough.putpixel((x,y),(255,int(90+noise*20+a*100),int(230-a*95)))
  heights.append(row)
 for y in range(n):
  for x in range(n):
   dx=(heights[y][(x+1)%n]-heights[y][(x-1)%n])*.5;dy=(heights[(y+1)%n][x]-heights[(y-1)%n][x])*.5;length=math.sqrt(dx*dx+dy*dy+1);normal.putpixel((x,y),(int(127.5-dx/length*127.5),int(127.5-dy/length*127.5),int(127.5+127.5/length)))
 results=[]
 for label,img in [('base',diff),('roughness',rough),('normal',normal)]:
  p=out/f'{kind}-{label}.png';img.save(p,optimize=True);results.append(p.read_bytes())
 return results
textures={k:maps(k)for k in ['marble','bronze']}
for p in root.glob('*.glb'):
 raw=p.read_bytes();jlen,jtype=struct.unpack_from('<II',raw,12);doc=json.loads(raw[20:20+jlen]);offset=20+jlen
 if any(m.get('pbrMetallicRoughness',{}).get('baseColorTexture') for m in doc.get('materials',[])): continue
 blen,btype=struct.unpack_from('<II',raw,offset);binary=bytearray(raw[offset+8:offset+8+blen]);doc.setdefault('images',[]);doc.setdefault('textures',[]);doc.setdefault('samplers',[]).append({'magFilter':9729,'minFilter':9987,'wrapS':10497,'wrapT':10497});sampler=len(doc['samplers'])-1;cache={}
 for mat in doc.get('materials',[]):
  name=mat.get('name','');kind='marble'if name=='Warm limestone'else 'bronze'if name in ['Aged bronze','Brushed gold']else None
  if not kind:continue
  if kind not in cache:
   ids=[]
   for image in textures[kind]:
    binary.extend(b'\x00'*(-len(binary)%4));view=len(doc['bufferViews']);doc['bufferViews'].append({'buffer':0,'byteOffset':len(binary),'byteLength':len(image)});binary.extend(image);imageid=len(doc['images']);doc['images'].append({'bufferView':view,'mimeType':'image/png'});ids.append(len(doc['textures']));doc['textures'].append({'sampler':sampler,'source':imageid})
   cache[kind]=ids
  base,rough,normal=cache[kind];pbr=mat.setdefault('pbrMetallicRoughness',{});pbr['baseColorTexture']={'index':base};pbr['metallicRoughnessTexture']={'index':rough};pbr['baseColorFactor']=[1,1,1,1];pbr['roughnessFactor']=1;pbr['metallicFactor']=1;mat['normalTexture']={'index':normal,'scale':.3 if kind=='marble'else .2}
 binary.extend(b'\x00'*(-len(binary)%4));doc['buffers'][0]['byteLength']=len(binary);j=json.dumps(doc,separators=(',',':')).encode();j+=b' '*(-len(j)%4);glb=struct.pack('<III',0x46546c67,2,12+8+len(j)+8+len(binary))+struct.pack('<II',len(j),0x4e4f534a)+j+struct.pack('<II',len(binary),0x004e4942)+binary;p.write_bytes(glb)
manifest=json.loads((root/'manifest.json').read_text());manifest['materialGenerator']='scripts/bake-original-materials.py';manifest['materials']='Original128x128 marble veining and bronze patina: base colour, metallic/roughness and tangent normal maps embedded into GLB.'
for a in manifest['assets']:
 data=(pathlib.Path('public')/a['path']).read_bytes();a['bytes']=len(data);a['sha256']=hashlib.sha256(data).hexdigest();a['materials']='Embedded original marble/bronze PBR maps plus enamel/leather/paper materials'
(root/'manifest.json').write_text(json.dumps(manifest,indent=2))
print('Baked original PBR textures into six GLBs')
