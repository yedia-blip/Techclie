var CSO='r',OFQ='',OFM='',OFS='r';
function ofh(l){l=l||(OF||[]).filter(x=>!x.postule&&x.statut=='ouverte');if(ot=='o'){const q=nrm(OFQ);l=l.filter(x=>(!OFM||x.metier==OFM)&&(!q||nrm([x.metier,x.description,x.ville,x.chercheur].join(' ')).includes(q)));l=l.slice().sort((a,b)=>(OFS=='a'?1:-1)*(new Date(a.cree_le)-new Date(b.cree_le)))}
  return l.map(offc).join('')||'<p class="m">'+(ot=='o'?(OFQ||OFM?'Aucune offre ne correspond à ta recherche.':'Aucune offre pour tes métiers dans ta ville pour le moment.'):'Tu n’as pas encore postulé.')+'</p>'}
function ofl(){const e=$('#ofl');if(e)e.innerHTML=ofh()}
const ofb=l=>{const ms=[...new Set(l.map(x=>x.metier))];return `<div class="fb"><input placeholder="Rechercher une offre…" value="${esc(OFQ)}" oninput="OFQ=this.value;ofl()">${ms.length>1?`<select onchange="OFM=this.value;ofl()"><option value="">Tous les métiers</option>${ms.map(m=>`<option ${m==OFM?'selected':''}>${esc(m)}</option>`).join('')}</select>`:''}<select onchange="OFS=this.value;ofl()"><option value="r" ${OFS=='r'?'selected':''}>Plus récentes</option><option value="a" ${OFS=='a'?'selected':''}>Plus anciennes</option></select></div>`};
const csh=()=>{const l=(CS||[]).slice();if(CSO=='n')l.sort((a,b)=>(+b.moyenne||0)-(+a.moyenne||0)||(+b.nb_avis||0)-(+a.nb_avis||0));return l.map(cc).join('')||'<p class="m">Aucun technicien n’a encore postulé.</p>'};
function csl(o){CSO=o;const a=$('#so1'),b=$('#so2');if(a)a.className=o=='r'?'on':'';if(b)b.className=o=='n'?'on':'';const e=$('#csl');if(e)e.innerHTML=csh()}
function msq(v){v=nrm(v);document.querySelectorAll('.cv[data-n]').forEach(e=>{e.style.display=e.dataset.n.includes(v)?'':'none'})}
//FIN
