const TOUR={t:[
{i:'spark',h:'Bienvenue sur TechClie',p:'TechClie te met en relation avec des clients qui cherchent un technicien. Voici l’essentiel en quelques étapes.'},
{i:'cap',h:'Ajoute ton métier',p:'Dans Bureau, ajoute ton métier et passe le test d’admission. Une fois réussi, tu reçois les offres de ton métier.'},
{i:'brief',h:'Postule aux offres',p:'Dans l’onglet Offres, touche une offre puis Postuler. Postuler utilise des connects, que tu achètes dans Dépôt.'},
{i:'chat',h:'Discute et sois choisi',p:'Le client peut discuter avec toi puis te confirmer. Les numéros de téléphone restent masqués jusqu’à la confirmation. Une commission de 10 % est due après un travail confirmé.'},
{i:'badge',h:'Gagne la confiance',p:'Ajoute ta photo, demande le badge « Vérifié » et publie une vidéo de présentation dans Bureau → Publicité. Touche ta photo en haut à gauche pour ouvrir le menu.'}],
c:[
{i:'spark',h:'Bienvenue sur TechClie',p:'TechClie te met en relation avec des techniciens de confiance. Voici l’essentiel en quelques étapes.'},
{i:'brief',h:'Publie une offre',p:'Sur l’Accueil, touche « Proposer une offre » : choisis le métier, décris ton besoin et ta ville. Une proposition est utilisée.'},
{i:'user',h:'Choisis ton technicien',p:'Les techniciens postulent à ton offre. Touche leur photo pour voir leur profil, leurs étoiles et leur publicité, puis « Discuter ».'},
{i:'check',h:'Confirme et note',p:'Quand tu es d’accord, confirme le technicien : son numéro devient visible. À la fin du travail, donne une note en étoiles.'},
{i:'help',h:'Tu n’es pas seul(e)',p:'Besoin d’aide ? Ouvre Messages : l’assistant et le support sont là. Touche ta photo en haut à gauche pour le menu et les notifications.'}]};
function tourCheck(){try{if(localStorage.getItem('tour_'+me.id))return;tourOpen()}catch(e){}}
function tourOpen(){if($('#tr'))return;const L=TOUR[me.role=='technicien'?'t':'c'];let i=0,x0=0;const o=document.createElement('div');o.id='tr';o.className='ovl tr';document.body.appendChild(o);
  const draw=()=>{const s=L[i];o.innerHTML=`<div class="trb"><button class="tx" onclick="tourEnd()">Passer</button></div><div class="trc"><div class="tri">${ic(s.i,0,56)}</div><h2>${s.h}</h2><p>${s.p}</p></div><div class="trf"><div class="dots">${L.map((_,k)=>`<i class="${k==i?'on':''}"></i>`).join('')}</div><button class="b" id="trn">${i<L.length-1?'Suivant':'Commencer'}</button></div>`;o.querySelector('#trn').onclick=()=>{if(i<L.length-1){i++;draw()}else tourEnd()}};
  o.ontouchstart=e=>{x0=e.touches[0].clientX};o.ontouchend=e=>{const dx=e.changedTouches[0].clientX-x0;if(dx<-50&&i<L.length-1){i++;draw()}else if(dx>50&&i>0){i--;draw()}};draw()}
function tourEnd(){try{localStorage.setItem('tour_'+me.id,'1')}catch(e){}const o=$('#tr');if(o)o.remove()}
//FIN
