Object.assign(I,{refresh:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',chev:'<path d="m6 9 6 6 6-6"/>'});
var CX=null,CK='photo',RT=null,RC=null,CAM=null;
const uid=()=>typeof me!=='undefined'&&me?me.id:AID;
const fm=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const ctime=d=>{const t=new Date(d);return t.toDateString()==new Date().toDateString()?t.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}):t.toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit'})};
const ago=ctime;
const dayL=d=>{const t=new Date(d),s=x=>x.toDateString();return s(t)==s(new Date())?'Aujourd’hui':s(t)==s(new Date(Date.now()-864e5))?'Hier':t.toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'})};
function big(s,t){const o=document.createElement('div');o.id='lb';o.innerHTML=`<div class="lbh"><button class="bk2" style="color:#fff" onclick="this.closest('#lb').remove()">${ic('arrowl',0,24)}</button><b>${esc(t||'Photo')}</b></div><img src="${s}" alt="">`;document.body.appendChild(o);
  const im=o.querySelector('img'),P={};let sc=1,tx=0,ty=0,d0=0,s0=1,lt=0;const ap=()=>{im.style.transform=`translate(${tx}px,${ty}px) scale(${sc})`},ds=()=>{const k=Object.values(P);return Math.hypot(k[0].x-k[1].x,k[0].y-k[1].y)};
  im.onpointerdown=e=>{P[e.pointerId]={x:e.clientX,y:e.clientY};try{im.setPointerCapture(e.pointerId)}catch(x){}if(Object.keys(P).length==2){d0=ds();s0=sc}else{const n=Date.now();if(n-lt<300){sc=sc>1?1:2.5;tx=ty=0;ap()}lt=n}};
  im.onpointermove=e=>{const p=P[e.pointerId];if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;if(Object.keys(P).length==2)sc=Math.min(5,Math.max(1,s0*ds()/d0));else if(sc>1){tx+=dx;ty+=dy}if(sc==1)tx=ty=0;ap()};
  im.onpointerup=im.onpointercancel=e=>{delete P[e.pointerId]}}
const vcard=(u,w,t,pre)=>`<div class="vm" data-u="${u}" data-w="${esc(w||'')}" data-t="${esc(t||'')}" onclick="pvid(this.dataset.u,this.dataset.w,this.dataset.t)"><video src="${u}${pre?'#t=0.1':''}" preload="${pre?'metadata':'none'}" muted playsinline ${pre?`onloadedmetadata="this.parentNode.querySelector('.vd').textContent=fm(this.duration||0)"`:''}></video><span class="vp">${ic('play',0,28)}</span><span class="vd"></span></div>`;
const wv=id=>{let s=0;for(const c of String(id))s=(s*31+c.charCodeAt(0))%9973;let h='';for(let i=0;i<34;i++){s=(s*7919+104729)%65537;h+=`<u style="height:${5+s%19}px"></u>`}return h};
function dlg(t,ok,fn){const o=document.createElement('div');o.className='shb';o.innerHTML=`<div class="shc"><p style="margin:0 0 14px">${esc(t)}</p><button class="b" id="dk">${esc(ok)}</button><button class="b g" id="dn">Annuler</button></div>`;document.body.appendChild(o);o.querySelector('#dn').onclick=()=>o.remove();o.querySelector('#dk').onclick=()=>{o.remove();fn()}}
function cbar(){return `<div class="msgr2" id="mbar"><div class="pill" id="pil"><button class="ib" onclick="cat()">${ic('paperclip',0,22)}</button><input id="mx" placeholder="Message" oninput="ctg()" onkeydown="if(event.key==='Enter')csnd()"><button class="ib" onclick="ccam()">${ic('camera',0,22)}</button></div><button class="rb2" id="mc" onmousedown="event.preventDefault()" onpointerdown="mdn(event)" onpointermove="mmv(event)" onpointerup="mup(event)" onpointercancel="mup(event)">${ic('mic',0,24)}</button></div><input id="cf" type="file" style="display:none" onchange="cfu(this)">`}
function ctg(){const m=$('#mc');if(m&&!RC)m.innerHTML=ic($('#mx').value.trim()?'send':'mic',0,24)}
async function cup(b,ext,ct,k,nom){const t=(ct&&ct!='application/octet-stream')?ct:(MIME[ext]||ct||'application/octet-stream');return csend({type:k,contenu:{photo:'📷 Photo',video:'🎬 Vidéo',audio:'🎤 Audio',fichier:'📎 '+(nom||'Fichier')}[k],blob:b,ext,ct:t,nom})}
function cins(o){return csend(o)}
function csnd(){const v=$('#mx').value.trim();if(!v)return;$('#mx').value='';ctg();return csend({contenu:v})}
function apl(b){const w=b.closest('.au'),a=w.querySelector('audio'),us=w.querySelectorAll('u');
  if(!a._i){a._i=1;a.onerror=()=>alert('Lecture impossible : ce fichier audio n’est pas lisible sur ce téléphone.');a.ontimeupdate=()=>{const d=isFinite(a.duration)&&a.duration?a.duration:(+w.dataset.d||0),f=d?Math.min(1,a.currentTime/d):0;us.forEach((u,i)=>u.classList.toggle('on',i<f*us.length));w.querySelector('.kn').style.left=f*100+'%';w.querySelector('.dd').textContent=fm(a.currentTime)};a.onplay=()=>b.innerHTML=ic('pause',0,22);a.onpause=()=>b.innerHTML=ic('play',0,22);a.onended=()=>{b.innerHTML=ic('play',0,22);us.forEach(u=>u.classList.remove('on'));w.querySelector('.kn').style.left='0';w.querySelector('.dd').textContent=w.dataset.t}}
  if(a.paused){document.querySelectorAll('.au audio').forEach(x=>{if(x!=a)x.pause()});const p=a.play();if(p&&p.catch)p.catch(()=>alert('Lecture impossible.'))}else a.pause()}
async function cref(){const b=$('#bb');if(!b||!CX)return;const cols='id,auteur_id,contenu,cree_le,type,fichier,nom_fichier';let r;
  for(const c of [cols+',lu,reponse_a',cols+',lu',cols]){r=await CX.q(sb.from(CX.t).select(c)).order('cree_le');if(!r.error)break}
  const data=r.data||[],hr=await sb.from('messages_masques').select('message_id').eq('user_id',uid()).eq('tbl',CX.t);CX.hid=new Set((hr.data||[]).map(x=>x.message_id));
  const ps=data.filter(x=>x.fichier).map(x=>x.fichier),U=CX.U||{};if(ps.length){const {data:su}=await sb.storage.from(CX.b).createSignedUrls(ps,3600);(su||[]).forEach(x=>U[x.path]=x.signedUrl)}
  CX.U=U;CX.data=data;cdraw(1);if(typeof crx=='function')crx()}
async function cview(o){CX.avo=o.av;CX.nm=o.titre;CX.avm=o.avm||'';R(`<div class="chh"><button class="bk bk2" onclick="${o.back}">${ic('arrowl',0,24)}</button>${o.av}<div><b>${esc(o.titre)}</b><div class="m">${esc(o.sous||'')}</div></div></div><div class="c" style="padding-bottom:84px"><div id="bb"></div></div><button id="sdn" class="sdn" style="display:none" onclick="scrollTo({top:document.body.scrollHeight,behavior:'smooth'})">${ic('chev',0,22)}</button><div id="rplb" class="rplb"></div>${cbar()}`,null,'cwp');
  const bb=$('#bb');let tm=0,mv=0;bb.oncontextmenu=e=>e.preventDefault();bb.onpointerdown=e=>{const el=e.target.closest('.bub[data-id]');if(!el)return;mv=0;clearTimeout(tm);tm=setTimeout(()=>{if(!mv&&!(CX.sel&&CX.sel.size))xs(el.dataset.id)},450)};bb.onpointermove=()=>{mv=1;clearTimeout(tm)};bb.onpointerup=bb.onpointercancel=()=>clearTimeout(tm);
  bb.addEventListener('click',e=>{if(CX.sel&&CX.sel.size){const el=e.target.closest('.bub[data-id]');e.preventDefault();e.stopPropagation();if(el)xs(el.dataset.id)}},true);onscroll=sdn;
  await cref();CX.rd&&CX.rd();if(RT)sb.removeChannel(RT);
  RT=sb.channel('ch'+Date.now()).on('postgres_changes',{event:'*',schema:'public',table:CX.t,filter:CX.filter},p=>{if(!$('#bb')||!CX||!CX.data)return;const e=p.eventType,n=p.new||{},od=p.old||{};
    if(e=='INSERT'){if(n.auteur_id==uid()||CX.data.some(x=>x.id==n.id)||(CX.ok&&!CX.ok(n)))return;const add=()=>{CX.data.push(n);cdraw();CX.rd&&CX.rd()};if(n.fichier)sb.storage.from(CX.b).createSignedUrl(n.fichier,3600).then(({data})=>{if(data){CX.U=CX.U||{};CX.U[n.fichier]=data.signedUrl}add()});else add()}
    else if(e=='UPDATE'){const x=CX.data.find(y=>y.id==n.id);if(x){x.lu=n.lu;cdraw()}}
    else if(e=='DELETE'){CX.data=CX.data.filter(y=>y.id!=od.id);cdraw()}}).on('postgres_changes',{event:'*',schema:'public',table:'reactions'},()=>{if($('#bb'))crx()}).subscribe()}
const MIME={mp3:'audio/mpeg',m4a:'audio/mp4',aac:'audio/aac',wav:'audio/wav',ogg:'audio/ogg',opus:'audio/ogg',weba:'audio/webm',flac:'audio/flac',mp4:'video/mp4','3gp':'video/3gpp',mov:'video/quicktime',mkv:'video/x-matroska',pdf:'application/pdf',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',doc:'application/msword',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',xls:'application/vnd.ms-excel',xlsx:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',txt:'text/plain'};
async function csend(o){if(CX.rep){o.rep=CX.rep.id;CX.rep=null;rpb()}const cx=CX,pd={id:'p'+Date.now()+Math.random().toString(36).slice(2,6),o,st:'wait',url:o.blob?URL.createObjectURL(o.blob):null};(cx.pend=cx.pend||[]).push(pd);cdraw(1);return cgo2(cx,pd)}
async function cgo2(cx,pd){pd.st='wait';try{const o=pd.o,row={contenu:o.contenu};if(o.type)row.type=o.type;if(o.rep)row.reponse_a=o.rep;
    if(o.blob){if(!pd.path){const p=cx.f()+'/'+Date.now()+'.'+o.ext,{error:e1}=await sb.storage.from(cx.b).upload(p,o.blob,{contentType:o.ct});if(e1)throw e1;pd.path=p}row.fichier=pd.path;row.nom_fichier=o.nom||null}
    const {data,error}=await sb.from(cx.t).insert({...cx.base(),...row}).select().single();if(error)throw error;
    cx.pend=cx.pend.filter(x=>x!==pd);if(data){cx.data=cx.data||[];if(!cx.data.some(x=>x.id==data.id))cx.data.push(data);if(data.fichier&&pd.url){cx.U=cx.U||{};cx.U[data.fichier]=pd.url}}}catch(e){pd.st='err'}
  if(CX===cx)cdraw(1)}
function cretry(id){const pd=(CX.pend||[]).find(x=>x.id==id);if(pd){pd.st='wait';cdraw(1);cgo2(CX,pd)}}
function cdrop(id){CX.pend=(CX.pend||[]).filter(x=>x.id!=id);cdraw(0)}
var NLU=0,BG=0,BI=typeof AID!=='undefined'?3:1;
function bdg(){const b=document.querySelectorAll('#nav button')[BI];if(b){let d=b.querySelector('.rdot');if(NLU>0&&!d){d=document.createElement('i');d.className='rdot';b.appendChild(d)}else if(!NLU&&d)d.remove()}
  if(!BG&&typeof sb!=='undefined'&&sb){BG=1;nl();sb.channel('bdg'+Date.now()).on('postgres_changes',{event:'*',schema:'public',table:'messages'},nl).on('postgres_changes',{event:'*',schema:'public',table:'support_messages'},nl).subscribe();setInterval(nl,30000)}}
async function nl(){try{const {data}=await sb.rpc('non_lus');NLU=+data||0;bdg()}catch(e){}}
Object.assign(I,{refresh:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',chev:'<path d="m6 9 6 6 6-6"/>'});
const cbd=(x,u,mine,pre)=>{const sec=x.nom_fichier&&/^\d+$/.test(x.nom_fichier)?+x.nom_fichier:0;
  if(x.type=='photo'&&u)return `<img src="${u}" onclick="big(this.src,'Photo')">`;
  if(x.type=='video'&&u)return vcard(u,mine?'Vous':CX.nm,x.cree_le?dayL(x.cree_le)+', '+hm(x.cree_le):'',pre);
  if(x.type=='audio'&&u)return sec?`<div class="au" data-d="${sec}" data-t="${fm(sec)}"><button onclick="apl(this)">${ic('play',0,22)}</button><div class="wc"><div class="wb"><div class="wv">${wv(x.id)}</div><i class="kn"></i></div><span class="dd">${fm(sec)}</span></div><span class="mb">${(mine?CX.avm:CX.avo)||''}<s>${ic('mic',0,13)}</s></span><audio src="${u}" preload="none"></audio></div>`:`<div class="fl"><span class="fi">${ic('music',0,24)}</span><div><b>${esc(x.nom_fichier||'Audio')}</b><audio controls preload="none" src="${u}" onerror="aer(this)"></audio><a class="ol" href="${u}" target="_blank">Ouvrir dans le lecteur du téléphone</a></div></div>`;
  if(x.type=='fichier'&&u)return `<a class="fl" href="${u}" target="_blank" download="${esc(x.nom_fichier||'fichier')}"><span class="fi">${ic('file',0,24)}</span><div><b>${esc(x.nom_fichier||'Fichier')}</b><small>Document</small></div></a>`;
  return esc(x.contenu).replace(/\n/g,'<br>')};
function aer(a){alert('Lecture impossible ('+(a.error?['','interrompue','réseau trop lent','décodage','format non pris en charge'][a.error.code]||'':'')+'). Touche « Ouvrir dans le lecteur du téléphone ».')}
function sdn(){const b=$('#sdn');if(b)b.style.display=(innerHeight+scrollY<document.body.scrollHeight-300)?'flex':'none'}
function cdraw(f){const b=$('#bb');if(!b||!CX||!CX.data)return;const nb=f||(innerHeight+scrollY>=document.body.scrollHeight-220),U=CX.U||{},hid=CX.hid||new Set(),sel=CX.sel||new Set(),RX=CX.rx||{};let last='';
  const vis=CX.data.filter(x=>!hid.has(String(x.id))),vids=vis.filter(x=>x.type=='video'&&x.fichier).slice(-5).map(x=>x.id);
  const rows=vis.map(x=>{const mine=x.auteur_id==uid(),day=x.cree_le?dayL(x.cree_le):'',sep=day!=last?`<div class="dsep"><span>${day}</span></div>`:'',med=x.fichier&&(x.type=='photo'||x.type=='video');last=day;
    const rx=RX[x.id]||[],g={};rx.forEach(r=>g[r.emoji]=(g[r.emoji]||0)+1);const rxh=rx.length?`<span class="rxp">${Object.keys(g).join('')}${rx.length>1?' '+rx.length:''}</span>`:'';
    const og=x.reponse_a?CX.data.find(y=>String(y.id)==String(x.reponse_a)):null,qt=og?`<div class="qt" onclick="xj('${og.id}')"><b>${og.auteur_id==uid()?'Vous':esc(CX.nm||'')}</b><span>${esc(rtx(og))}</span></div>`:'';
    return sep+`<div class="mrow ${sel.has(String(x.id))?'sl':''}"><div class="bub ${mine?'me':''} ${med?'med':''} ${rx.length?'hr':''}" data-id="${x.id}">${qt}${cbd(x,U[x.fichier],mine,vids.includes(x.id))}<small>${x.cree_le?hm(x.cree_le):''}${mine?(x.lu?' <span class="tk on">✓✓</span>':' <span class="tk">✓</span>'):''}</small>${rxh}</div></div>`});
  const pend=(CX.pend||[]).map(pd=>{const o=pd.o,med=o.type=='photo'||o.type=='video';return `<div class="mrow"><div class="bub me ${med?'med':''}">${cbd({id:pd.id,type:o.type,contenu:o.contenu,nom_fichier:o.nom},pd.url,1)}<small>${pd.st=='err'?`<b class="perr" onclick="cretry('${pd.id}')">${ic('refresh',0,14)} Non envoyé · Renvoyer</b> <b class="perr" onclick="cdrop('${pd.id}')">✕</b>`:'<i class="spn2"></i>'}</small></div></div>`});
  b.innerHTML=(rows.join('')+pend.join(''))||'<div class="dsep"><span>Écris le premier message</span></div>';if(nb)scrollTo(0,document.body.scrollHeight);sdn()}
//FIN
  
