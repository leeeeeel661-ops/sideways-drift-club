"""Atualiza o catálogo por plataforma. Execute a partir do checkout do site."""
from pathlib import Path
import argparse, hashlib, json, os, re, tempfile, zipfile
ROOT=Path(__file__).resolve().parents[1]
CAT=ROOT/'site'/'versoes.json'
pattern=re.compile(r'Sideways-(\d{1,4}\.\d{1,4}(?:\.\d{1,4})?)-(Windows\.zip|Android\.apk)')
def key(v):
    return tuple(map(int,(v+'.0').split('.')[:3]))
def entry(name, size, hash, file, title='', notes=''):
    match=pattern.fullmatch(name)
    if not match or not re.fullmatch('[a-zA-Z0-9_-]{15,120}',file) or not re.fullmatch('[a-f0-9]{64}',hash) or not 1000000<size<4294967296:
        raise ValueError('Nome, ID do Drive, SHA-256 ou tamanho inválido')
    v,kind=match.groups()
    return dict(os=kind.split('.')[0].lower(),version=v,file=file,bytes=size,sha256=hash,title=title.strip()[:90] or 'Nova versão '+v,notes=notes.strip()[:850])
def register(item,path=CAT):
    versions=json.loads(path.read_text(encoding='utf8')) if path.exists() else []
    for r in versions:
        if r==item:return False
        if r['os']==item['os'] and key(item['version'])<=key(r['version']):
            raise ValueError('A versão deve superar a última versão da plataforma')
        if r.get('file') and r['file']==item.get('file'):raise ValueError('Cada pacote precisa do seu próprio ID')
    versions.insert(0,item)
    versions.sort(key=lambda r:key(r['version']),reverse=True)
    tmp=path.with_suffix('.tmp')
    tmp.write_text(json.dumps(versions,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
    os.replace(tmp,path)
    return True
if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('arquivo',type=Path)
    p.add_argument('id_drive',nargs='?',default='offline_release_500')
    p.add_argument('--titulo',default='')
    p.add_argument('--notas',default='')
    a=p.parse_args()
    with a.arquivo.open('rb') as src:
        digest=hashlib.file_digest(src,'sha256').hexdigest()
    record=entry(a.arquivo.name,a.arquivo.stat().st_size,digest,a.id_drive,a.titulo,a.notas)
    with zipfile.ZipFile(a.arquivo) as z:
        if record['os']=='windows':
            if not any(n.lower().endswith('.exe') for n in z.namelist()):raise ValueError('Executável ausente')
        elif not {'classes.dex','AndroidManifest.xml'}.issubset(z.namelist()):raise ValueError('APK inválido')
        if z.testzip() is not None:raise ValueError('Pacote incompleto')
    from pacotes import pack
    for r in json.loads(CAT.read_text(encoding='utf8')):
        if r['os']==record['os'] and key(record['version'])<=key(r['version']):raise ValueError('Versão repetida ou anterior')
    pack(record,a.arquivo)
    print('Catálogo atualizado' if register(record) else 'Já registrado',record['os'],record['version'])
