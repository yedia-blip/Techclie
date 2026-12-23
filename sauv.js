Object.assign(I,{download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>'});
const TBS=["profiles", "administrateurs", "metiers", "questions_test", "technicien_metiers", "entreprises", "forfaits", "parametres", "demandes", "candidatures", "marches", "candidatures_marches", "depots", "commissions", "avis", "publicites", "signalements", "blocages", "verifications", "employes", "materiel", "ecritures", "evenements", "documents", "pieces"];
function dl(n,t,ty){const b=new Blob([t],{type:ty||'text/plain;charset=utf-8'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;document.body.appendChild(a);a.click();setTimeout(()=>{a.remove();URL.revokeObjectURL(a.href)},3000)}
const csvc=v=>{v=v==null?'':typeof v=='object'?JSON.stringify(v):String(v);return /[;"\n\r]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
const csv=(rows,cols)=>'\uFEFF'+[cols.join(';')].concat(rows.map(r=>cols.map(c=>csvc(r[c])).join(';'))).join('\r\n');
const dj2=()=>new Date().toISOString().slice(0,10);
function sdone(){try{localStorage.setItem('tc_sauv',String(Date.now()))}catch(e){}}
async function xtab(t){const {data,error}=await sb.rpc('admin_export',{p_table:t});if(error)throw error;return data}
async function sauv(){let last=0;try{last=+localStorage.getItem('tc_sauv')||0}catch(e){}const j=last?Math.floor((Date.now()-last)/864e5):null;
  R(`<div class="c"><h2>Sauvegarde et export</h2><div class="k"><b>Dernière sauvegarde complète</b><p class="m" style="color:${j==null||j>7?'var(--bad)':'var(--ok)'}">${last?new Date(last).toLocaleString('fr-FR')+' (il y a '+j+' jour'+(j>1?'s':'')+')':'Aucune sauvegarde faite sur cet appareil.'}</p></div>
  <p class="m">Les fichiers contiennent des données personnelles (téléphones, e-mails). Garde-les en lieu sûr et ne les partage pas. Les messages et les fichiers des conversations ne sont pas inclus.</p>
  <button class="b" onclick="sfull()">${ic('download',0,20)} Sauvegarde complète (JSON)</button><div id="sps" class="m"></div>
  <h3>Exports pour Excel</h3><button class="b g" onclick="scsv('profiles')">Comptes (CSV)</button><button class="b g" onclick="scsv('depots')">Dépôts (CSV)</button><button class="b g" onclick="scsv('commissions')">Commissions (CSV)</button></div>`,0)}
async function sfull(){const o={exporte_le:new Date().toISOString(),tables:{}},p=$('#sps');let ok=0,ko=[];
  for(const t of TBS){if(p)p.textContent='Export de '+t+'…';try{const d=await xtab(t);if(d){o.tables[t]=d;ok++}}catch(e){ko.push(t)}}
  dl('techclie-sauvegarde-'+dj2()+'.json',JSON.stringify(o),'application/json');sdone();if(p)p.textContent='Fichier téléchargé : '+ok+' tables'+(ko.length?' (échec : '+ko.join(', ')+')':'')+'.';setTimeout(sauv,1500)}
async function scsv(t){try{const d=await xtab(t)||[];if(!d.length)return alert('Aucune donnée à exporter.');const pr=await xtab('profiles'),nm={};pr.forEach(x=>nm[x.id]=x.nom);const rows=d.map(x=>({...x,nom:nm[x.user_id]||x.nom||''}));
    const cols=Object.keys(rows[0]).filter(k=>!['photo_maj','avatar','cree_par'].includes(k));cols.sort((a,b)=>(a=='nom'?-1:b=='nom'?1:0));dl('techclie-'+t+'-'+dj2()+'.csv',csv(rows,cols),'text/csv;charset=utf-8');tst('Fichier téléchargé')}catch(e){alert('Export impossible : '+(e.message||e))}}
//FIN
