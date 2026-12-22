
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let state={dest:'hors-europe',style:'ville',duree:'semaine',bagage:'cabine',enfants:'non'};
let items=[],done=new Set(),critOnly=false,query='';
async function load(){items=await (await fetch('assets/checklist.json')).json();render();}
function visible(){return items.filter(it=>{
 const tags=it[4];
 if(tags==='hors-europe'&&state.dest==='europe')return false;
 if(tags==='enfants'&&state.enfants!=='oui')return false;
 if(tags==='plage'&&state.style!=='plage')return false;
 if(tags==='roadtrip'&&state.style!=='roadtrip')return false;
 if(tags==='avion'&&state.bagage==='train')return false;
 if(critOnly&&it[3]!=='crit')return false;
 if(query&&!(it[1]+it[2]).toLowerCase().includes(query))return false;
 return true;});}
function badge(n){return n==='crit'?'<span class="badge b-crit">Critique</span>':n==='malin'?'<span class="badge b-malin">Malin</span>':'<span class="badge b-conf">Confort</span>';}
function render(){
 const vis=visible();let html='',last='';
 vis.forEach(it=>{const i=items.indexOf(it);
  if(it[0]!==last){html+='<h3>'+it[0]+'</h3>';last=it[0];}
  html+='<label class="item'+(done.has(i)?' done':'')+'"><input type="checkbox" data-i="'+i+'" '+(done.has(i)?'checked':'')+'><span><span class="t">'+it[1]+'</span>'+badge(it[3])+'<div class="r"><b>Notre reco :</b> '+it[2]+'</div></span></label>';});
 $('#list').innerHTML=html||'<p>Aucun point ne correspond.</p>';
 $$('#list input').forEach(c=>c.onchange=()=>{c.checked?done.add(+c.dataset.i):done.delete(+c.dataset.i);render();});
 const pct=vis.length?Math.round(vis.filter(it=>done.has(items.indexOf(it))).length/vis.length*100):0;
 $('#prog').style.width=pct+'%';$('#prog2').style.width=pct+'%';
 $('#count').textContent=vis.length+' points · '+pct+' % fait';
 const eu=state.dest==='europe';
 $('#esim-reco').innerHTML=eu?'<b>Notre reco en Europe :</b> votre forfait français fonctionne en roaming inclus dans l\'UE, pas besoin d\'eSIM. Vérifiez juste votre enveloppe data Europe.':'<b>Notre reco hors Europe :</b> eSIM installée avant le départ, data dès l\'atterrissage, numéro français conservé pour les codes de banque.';
}
$$('.chip').forEach(ch=>ch.onclick=()=>{const q=ch.dataset.q;state[q]=ch.dataset.v;
 $$('.chip[data-q="'+q+'"]').forEach(c=>c.classList.toggle('on',c===ch));render();});
$('#crit').onclick=e=>{critOnly=!critOnly;e.target.classList.toggle('on',critOnly);render();};
$('#search').oninput=e=>{query=e.target.value.toLowerCase();render();};
$('#add').onclick=()=>{const v=$('#perso').value.trim();if(!v)return;items.push(['Mes points',v,'Ajouté par vous.','conf','']);$('#perso').value='';render();};
$('#copy').onclick=async()=>{const left=visible().filter(it=>!done.has(items.indexOf(it))).map(it=>'☐ '+it[1]).join('\n');
 try{await navigator.clipboard.writeText('Check-list voyage — reste à faire\n'+left);$('#copy').textContent='Copié ✓';}
 catch(e){prompt('Copiez votre liste :',left);}};
function goCalc(){const j=+$('#jours').value||7,u=$('#usage').value;
 const per={leger:0.3,normal:0.8,intensif:2}[u];const total=Math.ceil(j*per);
 $('#go-out').textContent='≈ '+total+' Go pour '+j+' jours en usage '+u+'. Prenez la taille au-dessus si vous partagez la connexion.';}
$('#jours').oninput=goCalc;$('#usage').onchange=goCalc;goCalc();load();
