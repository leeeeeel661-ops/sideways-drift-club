"""Prepara as partes públicas e verifica a integridade dos downloads."""
import re, hashlib, json, os, sys, urllib.request, zipfile
from pathlib import Path
from lancar import CAT, key
BASE='https://sideways-drift-club.lighttang18.chatgpt.site/'
SIZE=8*1024*1024
def filename(r):
 return 'Sideways-'+r['version']+'-'+{'windows':'Windows.zip','android':'Android.apk'}[r['os']]
def path(r):
 return CAT.parent/'jogo'/r['os']/r['version']
def pack(r,src):
 assert src.name==filename(r) and src.stat().st_size==r['bytes']
 with zipfile.ZipFile(src) as z:
  assert not z.testzip()
  if r['os']=='windows':
   assert any(n.lower().endswith('.exe') for n in z.namelist())
   assert all(n.lower().endswith(('.exe','.txt','.md','.pdf')) or n.endswith('/') or re.fullmatch(r'HD/[fs](?:[0-9]|1[01])\.bmp',n) for n in z.namelist())
  else: assert {'classes.dex','AndroidManifest.xml'}.issubset(z.namelist())
 with src.open('rb') as f:
  assert hashlib.file_digest(f,'sha256').hexdigest()==r['sha256']
  f.seek(0)
  d=path(r); d.mkdir(exist_ok=True,parents=True)
  r.pop('file',None)
  r['parts']=[]
  while chunk:=f.read(SIZE):
   dest=d/(str(len(r['parts']))+'.bin')
   dest.write_bytes(chunk)
   r['parts'].append(hashlib.sha256(chunk).hexdigest())
def verify(remote=False):
 rows=json.loads(CAT.read_text(encoding='utf8'))
 for system in ('windows','android'):
  r=max((x for x in rows if x['os']==system),key=lambda x:key(x['version']))
  h=hashlib.sha256();size=0
  for n,expected in enumerate(r['parts']):
   dest=path(r)/(str(n)+'.bin')
   if remote or not dest.exists():
    if r['version']!='5.0': raise FileNotFoundError('Confirme as partes locais para a versão '+r['version'])
    b=urllib.request.urlopen(BASE+dest.relative_to(CAT.parent).as_posix(),timeout=90).read()
    assert hashlib.sha256(b).hexdigest()==expected
    if not remote:
     dest.parent.mkdir(parents=True,exist_ok=True)
     dest.write_bytes(b)
   else:b=dest.read_bytes()
   assert hashlib.sha256(b).hexdigest()==expected
   h.update(b);size+=len(b)
  assert h.hexdigest()==r['sha256'] and size==r['bytes']
  print(filename(r),size,h.hexdigest(),flush=True)
if __name__=='__main__':verify('--online' in sys.argv)
