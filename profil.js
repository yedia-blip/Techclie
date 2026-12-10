const pubx=v=>URL_+'/storage/v1/object/public/pubs/'+v,djx=d=>new Date(d).toLocaleDateString('fr-FR');
async function ptec(id){if($('#pf'))return;const o=document.createElement('div');o.id='pf';o.className='ovl';
  o.innerHTML=`<div class="pfh"><button class="bk2" onclick="this.closest('#pf').remove()">${ic('arrowl',0,24)}</button><b>Profil</b></div><div style="text-align:center;padding:60px"><i class="spn2" style="width:28px;height:28px;border-width:3px"></i></div>`;document.body.appendChild(o);
  const {data:p}=await sb.rpc('profil_technicien',{p_id:id});const top=o.querySelector('.pfh').outerHTML;
  if(!p){o.innerHTML=top+'<p class="m" style="padding:20px">Ce profil n’est pas disponible.</p>';return}
  const st=n=>{const r=Math.round(n);return '★'.repeat(r)+'☆'.repeat(5-r)},E=p.etoiles||{},tot=p.nb_avis||0,ph=p.photo?`${URL_}/storage/v1/object/public/avatars/${p.id}/avatar.jpg?v=${Date.parse(p.photo)}`:'',en=p.entreprise;
  o.innerHTML=top+`<div class="pfp">${ph?`<img src="${ph}" onclick="big(this.src,'Photo de profil')" alt="">`:`<span class="av2" style="font-size:64px;height:200px">${esc((p.nom||'?')[0].toUpperCase())}</span>`}</div><div class="c">
  <h2 style="margin:14px 0 2px">${esc(p.nom)}</h2><div class="m">${esc(p.ville||'')} · Membre depuis ${djx(p.depuis)}</div>
  <div class="k"><div class="row"><span class="stars" style="font-size:22px">${st(p.moyenne)}</span><b style="font-size:20px">${tot?(+p.moyenne).toFixed(1):'—'}</b></div><div class="m">${tot?tot+' avis de clients':'Pas encore noté'}</div></div>
  <h3>Entreprise</h3><div class="k">${en?`<b>${esc(en.nom)}</b><div class="m">${esc(en.adresse||'')}${en.ville?', '+esc(en.ville):''}</div><div class="m">Active depuis ${djx(en.depuis)}</div>`:'<p class="m">Aucune entreprise renseignée.</p>'}</div>
  <h3>Services</h3>${(p.metiers||[]).map(m=>`<div class="k"><b>${esc(m.nom)}</b>${m.experience?`<div class="m">Expérience : ${esc(m.experience)}</div>`:''}<div style="margin-top:6px">${(m.competences||[]).map(c=>`<span class="tg2">${esc(c)}</span>`).join('')}</div></div>`).join('')||'<div class="k"><p class="m">Aucun service affiché.</p></div>'}
  <h3>Publicité</h3><div class="k">${p.pub?`<div class="bub med" style="margin:0 0 8px">${vcard(pubx(p.pub.video))}</div><b>${esc(p.pub.titre)}</b>`:'<p class="m">Cette entreprise n’a pas de publicité.</p>'}</div>
  <h3>Avis des clients</h3><div class="k">${[5,4,3,2,1].map(n=>`<div class="bar5"><span style="width:44px">${n} ★</span><div><i style="width:${tot?Math.round((E[n]||0)/tot*100):0}%"></i></div><span style="width:26px;text-align:right">${E[n]||0}</span></div>`).join('')}</div>
  ${(p.avis||[]).map(a=>`<div class="k"><div class="row"><b>${esc(a.auteur||'Client')}</b><span class="stars">${st(a.etoiles)}</span></div><div class="m">${djx(a.cree_le)}</div>${a.commentaire?`<p style="margin:6px 0">${esc(a.commentaire)}</p>`:''}${(a.felicitations||[]).map(f=>`<span class="tg2">${esc(f)}</span>`).join('')}</div>`).join('')}
  </div>`}
//FIN
