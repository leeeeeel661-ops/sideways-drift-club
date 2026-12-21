from lancar import *
with tempfile.TemporaryDirectory() as d:
 p=Path(d)/'test.json'
 def add(v,t='Windows.zip',i=1):
  return register(entry('Sideways-'+v+'-'+t,2000000,'c'*64,str(i)*22),p)
 assert add('4.9')
 assert add('4.0','Android.apk',2)
 assert add('4.10',i=3)
 assert not add('4.10',i=3)
 for v,t in [('4.8','Windows.zip'),('4.10.0','Windows.zip'),('5.0','Projeto.zip'),('5.0','Windows.apk')]:
  try:add(v,t,4)
  except ValueError:continue
  raise AssertionError((v,t))
 a=json.loads(p.read_text())
 assert [e['version'] for e in a]==['4.10','4.9','4.0']
 assert a[-1]['os']=='android' and a[-1]['file']=='2'*22
print('OK • ordem numérica, plataformas separadas, duplicatas, regressões e código-fonte')
