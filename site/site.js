'use strict'
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const hero=$('.hero'),header=$('header'),menu=$('#menu')
const cars=[
 ['m2','BMW M2','ZACOE Widebody','3.0 L · 6 em linha',560,'7.300','G87'],
 ['m4','BMW M4','GT3 EVO','3.0 L · 6 em linha',590,'7.500','G82'],
 ['r34','Nissan Skyline','GT-R','2.6 L · 6 em linha',520,'8.400','R34'],
 ['911','Porsche 911','Turbo S','3.8 L · Boxer 6',650,'7.500','992'],
 ['gt','Porsche 911','GT3 RS','4.0 L · Boxer 6',525,'9.000','992']
]
const maps=[
 [11,'Sakura Bay','Mundo aberto · Japão','Siga as pétalas até a oficina, passe pelo metrô ou encare o desafio de velocidade.'],
 [12,'Nova Paulista','Mundo aberto · SP','Percorra avenidas de até 11,52 km, faça entregas no cais e ganhe créditos para mudar a pintura.'],
 [13,'Serra das Flores','15,17 km · Japão','Encaixe o carro nas curvas de montanha entre as cerejeiras em flor.'],
 [10,'São Paulo','Área livre · SP','Explore 2,16 km de ponta a ponta entre avenidas, ladeiras e o metrô elevado.'],
 [3,'Pátio 04','Treino livre · Santos, SP','Treine o slalom e conecte os círculos de drift em um pátio de 600 × 600 m.'],
 [4,'Costa Verde','10,2 km · RJ','Alterne entre túneis, mata e curvas de frente para o mar.'],
 [5,'Serra do Rastro','13,2 km · SC','Controle o carro nas curvas fechadas entre cachoeiras e paredões.'],
 [6,'Reta do Cerrado','14,8 km · GO','Teste a velocidade nas retas mais longas do jogo.'],
 [7,'Baía de Guanabara','12,2 km · RJ','Atravesse a ponte ao entardecer com os veleiros ao fundo.'],
 [8,'Rota das Dunas','11,8 km · CE','Passe entre dunas e torres de um parque eólico no litoral.'],
 [9,'Vale dos Vinhedos','11,9 km · RS','Acompanhe o relevo das colinas sob os balões.'],
 [0,'Baía Neon','10,3 km · Japão','Encadeie as curvas de um circuito urbano iluminado à noite.'],
 [1,'Cânion Rubro','10,3 km · EUA','Faça drift nas curvas entre paredões de rocha vermelha.'],
 [2,'Passo Alpino','10,8 km · Áustria','Contorne a montanha em meio a pinheiros e túneis.']
]
let ci=0,mi=0,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
try{if(localStorage.getItem('sdc-motion'))reduced=localStorage.getItem('sdc-motion')==='reduce'}catch{}
const set=(s,v)=>{$(s).textContent=v}
function press(group,i){all(group+' button').forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)))}
function btn(parent,label,content,click){
 const b=document.createElement('button');b.setAttribute('aria-label',label);b.innerHTML=content;b.onclick=click;$(parent).append(b)
}
const resolve=(n,length)=>(n+length)%length
let imgRevision=0
function selectCar(j){
 const dir=j>=ci?1:-1;ci=resolve(j,cars.length)
 const [id,title,trim,engine,cv,rpm,gen]=cars[ci]
 const im=$('#mainCar'),src='media/'+id+'.webp',rev=++imgRevision
 if(im.getAttribute('src')!==src){
  const p=new Image();p.src=src
  p.decode().catch(()=>{}).then(()=>{
   if(rev!==imgRevision)return
   im.src=src;im.alt=title+' '+trim
   if(!reduced)im.animate([{opacity:.22,transform:'translateX('+(dir*18)+'%) scale(.91)',filter:'blur(6px)'},{opacity:1,transform:'translateX(0) scale(1)'}],{duration:540,easing:'cubic-bezier(.19,.78,.2,1)'})
  })
 }
 set('#carTitle',title);set('#carTrim',trim);set('#modelLabel',title);set('#bodyName',gen+' · '+trim)
 set('#engine',engine);set('#power',cv+' cv');set('#torque',cv+' cv');set('#rpm',rpm+' rpm')
 press('#garage',ci);press('#dots',ci)
}
cars.forEach(([id,title,trim],i)=>{
 btn('#dots',title+' '+trim,'',()=>selectCar(i))
 btn('#garage',title+' '+trim,'<img loading="lazy" src="media/'+id+'.webp" alt="">'+(i>2?'911 '+trim:title),()=>selectCar(i))
})
selectCar(0)
$('#carPrev').onclick=()=>selectCar(ci-1);$('#carNext').onclick=()=>selectCar(ci+1)
function selectMap(j){
 mi=resolve(j,maps.length);const [id,name,kind,text]=maps[mi]
 const im=$('#mapPic');im.src='media/pista'+id+'.jpg';im.alt='Mapa '+name+' no Sideways'
 if(!reduced&&j!==0)im.animate([{opacity:.35,transform:'scale(1.06)'},{opacity:1,transform:'scale(1)'}],{duration:520,easing:'ease-out'})
 set('#kind',kind);set('#place',name);set('#description',text);set('#count',(mi+1)+' / '+maps.length)
 press('#mapList',mi)
 const strip=$('#mapList'),tab=strip.children[mi]
 strip.scrollLeft=tab.offsetLeft-strip.offsetLeft-(strip.clientWidth-tab.clientWidth)/2
}
maps.forEach(([id,name],i)=>btn('#mapList',name,'<img loading="lazy" src="media/pista'+id+'.jpg" alt="">',()=>selectMap(i)))
selectMap(0)
$('#mapPrev').onclick=()=>selectMap(mi-1);$('#mapNext').onclick=()=>selectMap(mi+1)
function swipe(el,action){
 let start
 el.addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId)})
 el.addEventListener('pointerup',e=>{if(!start)return;const dx=start[0]-e.clientX,dy=start[1]-e.clientY;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))action(Math.sign(dx));start=null})
 el.addEventListener('pointercancel',()=>start=null)
}
swipe($('.model'),d=>selectCar(ci+d));swipe($('.scene'),d=>selectMap(mi+d))
function toggleMenu(v){header.classList.toggle('open',v);menu.setAttribute('aria-expanded',String(v))}
menu.onclick=()=>toggleMenu(!header.classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))toggleMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)})
function scroll(){
 header.classList.toggle('opaque',scrollY>30)
 let active='#inicio'
 for(const a of all('nav a'))if($(a.hash).getBoundingClientRect().top<innerHeight*.37)active=a.hash
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-10)active='#novidades'
 for(const a of all('nav a'))a.classList.toggle('active',a.hash===active)
}
window.addEventListener('scroll',scroll,{passive:true});scroll()
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(events=>events.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');io.unobserve(e.target)}}),{rootMargin:'70px'})
 for(const e of all('.enter')){if(e.getBoundingClientRect().top>innerHeight)e.classList.add('wait');io.observe(e)}
}
const cv=$('#embers'),cx=cv.getContext('2d'),m=$('.model')
let onScreen=true,raf=0,x=0,y=0,tx=0,ty=0
const sparks=Array.from({length:50},()=>[Math.random(),Math.random(),.2+Math.random(),Math.random()])
function size(){cv.width=hero.clientWidth;cv.height=hero.clientHeight}
window.addEventListener('resize',size);size()
hero.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;tx=(e.clientX/innerWidth-.5)*23;ty=(e.clientY/innerHeight-.5)*15})
hero.addEventListener('pointerleave',()=>{tx=ty=0})
function animate(t){
 raf=0
 if(!onScreen||reduced||document.hidden)return
 x+=(tx-x)*.052;y+=(ty-y)*.052
 m.style.setProperty('--mx',x+'px');m.style.setProperty('--my',y+'px')
 hero.style.setProperty('--b',(-x*.37)+'px')
 const w=cv.width,h=cv.height
 cx.clearRect(0,0,w,h)
 for(const [u,v,f,b] of sparks){
  const life=(v+t*f*.000084)%1,X=w*((u+life*.165)%1),Y=h*(.84-life*.68)
  cx.globalAlpha=Math.sin(life*Math.PI)*b*.68;cx.fillStyle=b>.48?'#c4ff3c':'#abf8ff'
  cx.beginPath();cx.ellipse(X,Y,f*2.4,f*.94,-.72,0,7);cx.fill()
 }
 raf=requestAnimationFrame(animate)
}
function restart(){if(!raf)raf=requestAnimationFrame(animate)}
function movement(){
 document.documentElement.classList.toggle('reduced',reduced)
 $('#motion').setAttribute('aria-pressed',String(reduced));set('#motion',reduced?'Ativar animações':'Reduzir movimento')
 if(reduced){cx.clearRect(0,0,cv.width,cv.height);m.style.removeProperty('--mx');m.style.removeProperty('--my')}else restart()
}
movement()
$('#motion').onclick=()=>{reduced=!reduced;movement();try{localStorage.setItem('sdc-motion',reduced?'reduce':'full')}catch{}}
if('IntersectionObserver' in window)new IntersectionObserver(es=>{onScreen=es[0].isIntersecting;restart()}).observe(hero)
const film=$('#cinema'),movie=$('video'),sound=$('.sound')
let audio,volume,enabled=false
function mix(){
 if(volume) volume.gain.setTargetAtTime(enabled&&!film.open&&!document.hidden ? .035 : 0,audio.currentTime,.08)
}
sound.onclick=async()=>{
 if(!audio){
  audio=new AudioContext();volume=audio.createGain();volume.gain.value=0;volume.connect(audio.destination)
  const cycle=audio.createOscillator(),sweep=audio.createGain()
  cycle.frequency.value=.13;sweep.gain.value=2.6;cycle.connect(sweep);cycle.start()
  for(const [hz,l] of [[48,.78],[96,.48],[144,.21],[192,.13],[288,.065]]){
   const osc=audio.createOscillator(),part=audio.createGain();osc.frequency.value=hz;part.gain.value=l
   const depth=audio.createGain();depth.gain.value=hz/48;sweep.connect(depth);depth.connect(osc.frequency)
   osc.connect(part);part.connect(volume);osc.start()
  }
 }
 await audio.resume();enabled=!enabled;mix();sound.setAttribute('aria-pressed',String(enabled));sound.title=enabled?'Desligar som':'Ligar som';sound.setAttribute('aria-label',sound.title)
}
document.addEventListener('visibilitychange',()=>{mix();restart()})
$('#watch').onclick=()=>{film.showModal();mix();movie.play().catch(()=>{})}
$('#close').onclick=()=>film.close();film.addEventListener('click',e=>{if(e.target===film)film.close()})
film.onclose=()=>{movie.pause();mix()}
const platform={windows:['Windows','Windows 10 ou 11 de 64 bits com WebView2 e WebGL 2. Extraia tudo e mantenha a pasta HD ao lado do jogo. Reserve 1,6 GB.','win','ZIP','windows'],android:['Android','Android 8 ou superior com WebGL 2. Instale o APK e use o modo Massinha em celulares mais leves.','android','APK','android-app']}
// O navegador também aceita lançamentos públicos estáveis do repositório original.
const project='leeeeeel661-ops/sideways-drift-club'
const releasesEndpoint='https://api.github.com/repositories/1505960296/releases?per_page=50'
function releaseCatalog(releases) {
 if(!Array.isArray(releases))return []
 const result=[]
 for(const rel of releases) {
  if(!rel || rel.draft!==false || rel.prerelease!==false || !rel.published_at || !Array.isArray(rel.assets))continue
  for(const asset of rel.assets) {
   const m=/^Sideways-(\d{1,4}\.\d{1,4}(?:\.\d{1,4})?)-(Windows\.zip|Android\.apk)$/.exec(asset.name)
   if(!m || asset.state!=='uploaded'|| !Number.isSafeInteger(asset.size) || asset.size<1000000)continue
   const os=m[2].startsWith('Windows')?'windows':'android'
   if(!['v'+m[1],'v'+m[1]+'-'+(os==='android'?'Android':'Windows')].includes(rel.tag_name))continue
   const url='https://github.com/'+project+'/releases/download/'+rel.tag_name+'/'+asset.name
   if(asset.browser_download_url!==url)continue
   result.push({os,version:m[1],bytes:asset.size,title:String(rel.name||rel.tag_name).slice(0,100),
    notes:String(rel.body||'').slice(0,1200),releaseURL:url})
  }
 }
 return result
}
const versionCmp=(a,b)=>{
 const x=a.version.split('.').map(Number),y=b.version.split('.').map(Number)
 return x[0]-y[0]||x[1]-y[1]||(x[2]||0)-(y[2]||0)
}
function mergeCatalog(base,official) {
 const rows=base.filter(r=>r&&Object.hasOwn(platform,r.os)&&/^\d+(\.\d+){1,2}$/.test(r.version)&&Array.isArray(r.parts)&&r.parts.length>0&&r.parts.every(h=>/^[a-f0-9]{64}$/.test(h))&&Number.isSafeInteger(r.bytes)&&r.bytes>0).map(({releaseURL,...r})=>r)
 for(const item of official) {
  if(!rows.some(r=>r.os===item.os&&versionCmp(r,item)===0))rows.push(item)
 }
 return rows.sort((a,b)=>versionCmp(b,a))
}
function fetchBlock(r,n,attempt) {
 const path='jogo/'+r.os+'/'+r.version+'/'+n+'.bin'
 if(!window.SDC || r.version!=='5.0'){
  const url=window.SDC ? new URL(path,window.SDC.base) : path
  const controller=new AbortController()
  const timer=setTimeout(()=>controller.abort(),90000)
  return fetch(url,{credentials:'omit',cache:attempt?'reload':'default',signal:controller.signal})
    .then(async resp=>{
     if(!resp.ok)throw Error('HTTP '+resp.status)
     return new Response(await resp.arrayBuffer())
    }).finally(()=>clearTimeout(timer))
 }
 // A edição 5.0 permanece hospedada no endereço original.
 return new Promise((resolve,reject)=>{
  const channel=new MessageChannel()
  const timer=setTimeout(()=>{channel.port1.close();reject(Error('Tempo esgotado'))},90000)
  channel.port1.onmessage=({data})=>{
   clearTimeout(timer);channel.port1.close()
   if(data instanceof ArrayBuffer)resolve(new Response(data))
   else reject(Error('Bloco ausente'))
  }
  parent.postMessage({type:'sdc-bin',path},window.SDC.origin,[channel.port2])
 })
}

async function download(r,button,ext){
 if(button.disabled)return
 const original=button.innerHTML
 const announce=v=>{button.textContent=v;button.setAttribute('aria-label',v)}
 button.disabled=true
 announce('Baixando 0%')
 try{
  const pieces=[]
  let done=0
  for(const [n,hash] of r.parts.entries()){
   let bytes
   for(let attempt=0;attempt<3;attempt++){
    try{
     const response=await fetchBlock(r,n,attempt)
     if(!response.ok)throw Error('HTTP '+response.status)
     bytes=await response.arrayBuffer()
     const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('')
     if(digest!==hash)throw Error('Integridade inválida')
     break
    }catch(e){
     if(attempt===2)throw e
     await new Promise(resolve=>setTimeout(resolve,800*(1+attempt)))
    }
   }
   pieces.push(new Blob([bytes]))
   done+=bytes.byteLength
   announce('Baixando '+Math.round(100*done/r.bytes)+'%')
  }
  if(done!==r.bytes)throw Error('Tamanho inválido')
  const link=document.createElement('a')
  const blob=new Blob(pieces,{type:r.os==='windows'?'application/zip':'application/vnd.android.package-archive'})
  link.download='Sideways-'+r.version+'-'+platform[r.os][0]+'.'+ext.toLowerCase()
  link.href=URL.createObjectURL(blob)
  link.textContent='Salvar '+link.download
  link.className='under'
  const help=document.createElement('div')
  help.className='save';help.append(link)
  button.closest('article').append(help)
  link.click()
  announce('Arquivo pronto')
  setTimeout(()=>{URL.revokeObjectURL(link.href);help.remove();button.innerHTML=original;button.disabled=false;button.setAttribute('aria-label','Baixar '+platform[r.os][0])},120000)
 }catch(e){
  announce('Tentar de novo')
  button.disabled=false
  set('#status','Não foi possível concluir o download. Verifique a conexão e tente de novo.')
 }
}

let versionKey=''
function render(valid){
 const row=document.createDocumentFragment(),history=document.createDocumentFragment()
 for(const [os,[name,hint,sym,ext,anchor]] of Object.entries(platform)){
  const r=valid.find(d=>d.os===os)
  if(!r)throw Error('Faltam pacotes')
  const item=document.createElement('article')
  item.id=anchor;item.className='platform'
  const size=(r.bytes/1048576).toLocaleString('pt-BR',{maximumFractionDigits:1})+' MiB'
  item.innerHTML=`<div class="system"><svg><use href="#${sym}"/></svg><div><h3>${name}</h3><small>Versão ${r.version} · ${ext}</small></div></div><p>${hint}</p><div class="dlActions"><small>${size}</small><button aria-live="polite" aria-label="Baixar ${name} ${r.version}" class="btn"><svg><use href="#down"/></svg>Baixar ${ext}</button></div>`
  const button=item.querySelector('button')
  if(r.releaseURL){
   const a=document.createElement('a')
   a.href=r.releaseURL;a.target='_blank';a.rel='noopener noreferrer';a.className='btn'
   a.innerHTML=button.innerHTML;a.setAttribute('aria-label',button.getAttribute('aria-label'))
   button.replaceWith(a)
  }else button.onclick=()=>{set('#status','');download(r,button,ext)}
  row.append(item)
 }
 for(const [i,r] of valid.entries()){
  const item=document.createElement('details')
  item.open=i===0;item.innerHTML='<summary><span class="meta"></span><b></b></summary><p></p>'
  item.querySelector('.meta').textContent=platform[r.os][0]+'  /  '+r.version
  item.querySelector('b').textContent=r.title||'Nova versão'
  item.querySelector('p').textContent=r.notes||'Pacote atualizado para '+platform[r.os][0]+'.'
  history.append(item)
 }
 $('#downloads').replaceChildren(row);$('#updates').replaceChildren(history)
 if(!versionKey&&['#windows','#android-app','#novidades'].includes(location.hash))$(location.hash)?.scrollIntoView()
 if(versionKey)set('#status','Novos downloads disponíveis.')
}
let official=[],catalog,checking=false,lastCheck=0
function showVersions(){
 if(!catalog)return
 const data=mergeCatalog(catalog,official),key=JSON.stringify(data)
 if(versionKey!==key && !$('#downloads button:disabled')){render(data);versionKey=key}
}
async function refresh(){
 if(checking||Date.now()-lastCheck<60000)return
 checking=true;lastCheck=Date.now()
 try{
  catalog=window.SDC?.catalog || await (await fetch('versoes.json',{cache:'no-store'})).json()
  showVersions()
  const response=await fetch(releasesEndpoint,{credentials:'omit',signal:AbortSignal.timeout(8000)})
  if(response.ok){official=releaseCatalog(await response.json());showVersions()}
 }catch{
  if(!versionKey){set('#status','Não foi possível consultar os downloads. Recarregue a página.')}
 }finally{checking=false}
}
refresh()
setInterval(()=>{if(!document.hidden)refresh()},90000)
window.addEventListener('focus',refresh)

// Referências locais a símbolos continuam válidas mesmo com uma base externa.
function drawIcons(){
 for(const use of all('svg use[href^="#"]')){
  const symbol=document.getElementById(use.getAttribute('href').slice(1))
  if(symbol?.localName!=='symbol')continue
  const svg=use.ownerSVGElement
  svg.setAttribute('viewBox',symbol.getAttribute('viewBox'))
  use.replaceWith(...Array.from(symbol.childNodes,n=>n.cloneNode(true)))
 }
}
drawIcons()
new MutationObserver(drawIcons).observe($('#downloads'),{childList:true,subtree:true})
