var SU=[];
async function smsgs(){R(LD,5);const {data,error}=await sb.rpc('support_conversations');if(error)return R(`<div class="c"><div class="er">${esc(error.message)}</div></div>`,5);SU=data||[];
  R(`<div class="c"><h2>Messages</h2><p class="m">Tes conversations avec les utilisateurs.</p><button class="b" onclick="nmsg()">${ic('plus',0,20)}Nouveau message</button>${SU.map((c,k)=>`<div class="cv" onclick="sthrL(${k})">${AVA({id:c.user_id,nom:c.nom,photo_maj:c.photo})}<div class="cvm"><div class="row"><b>${esc(c.nom)}</b><small class="tt">${ago(c.quand)}</small></div><small>${c.role=='technicien'?'Technicien':'Chercheur'} · ${esc((c.dernier||'').slice(0,40))}</small></div></div>`).join('')||'<p class="m">Aucune conversation pour le moment.</p>'}</div>`,5)}
function sthrL(k){const c=SU[k];sthr(c.user_id,c.nom,c.photo)}
function sthr(id,nom,ph){CX={t:'support_messages',b:'support',f:()=>id,filter:'user_id=eq.'+id,q:s=>s.eq('user_id',id),base:()=>({user_id:id,auteur_id:AID})};cview({titre:nom,sous:'Conversation avec le créateur',av:AVA({id,nom,photo_maj:ph}),back:'smsgs()',idx:5})}
function asms(id){const u=UL.find(x=>x.id==id);sthr(id,u.nom,u.photo_maj)}
async function nmsg(){if(!UL.length){const {data}=await sb.from('profiles').select('id,nom,role,ville,statut,photo_maj').limit(500);UL=data||[]}
  R(`<div class="c"><button class="b g s" onclick="smsgs()">← Retour</button><h2 style="margin-top:12px">Nouveau message</h2><input id="nq" placeholder="Rechercher un utilisateur…" oninput="nlst()"><div id="nl"></div></div>`,5);nlst()}
function nlst(){const s=($('#nq').value||'').toLowerCase();$('#nl').innerHTML=UL.filter(x=>!s||(x.nom+' '+x.ville).toLowerCase().includes(s)).slice(0,60).map(x=>`<div class="k rw nv" onclick="asms('${x.id}')">${AVA(x)}<div><b>${esc(x.nom)}</b><small>${x.role=='technicien'?'Technicien':'Chercheur'} · ${esc(x.ville)}</small></div></div>`).join('')}
async function pays(id,st){const {data}=await sb.from('depots').select('id,type,montant_fc,numero_prezpay,statut,cree_le,profiles(id,nom,role,ville,photo_maj),forfaits(type,quantite)').eq('user_id',id).order('cree_le',{ascending:false}),l=(data||[]).filter(x=>st=='attente'?x.statut=='attente':x.statut!='attente');
  R(`<div class="c"><button class="b g s" onclick="det('${id}')">← Retour</button><h2 style="margin-top:12px">${st=='attente'?'À confirmer':'Déjà confirmés'}</h2>${l.map(card).join('')||'<p class="m">Aucun paiement.</p>'}</div>`,1)}
function asup(id){const u=UL.find(x=>x.id==id);dlg('Supprimer définitivement le compte de '+u.nom+' ? Ses données personnelles seront effacées. L’historique des paiements reste conservé.','Oui, supprimer',async()=>{const {error}=await sb.rpc('admin_supprimer_compte',{p_user:id});if(error)return alert(error.message);await usr()})}
async function retp(id,v){const {error}=await sb.rpc('admin_retirer_pub',{p_id:id,p_retiree:v});if(error)return alert(error.message);seg='p';usr()}
//FIN
  
