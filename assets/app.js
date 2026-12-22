
const ans={};let step=0;const steps=[...document.querySelectorAll('.qstep')];
const prog=document.getElementById('qprog'),qc=document.getElementById('qcount');
function show(n){step=Math.max(0,Math.min(n,steps.length-1));steps.forEach((s,i)=>s.classList.toggle('on',i===step));prog.style.width=(step/(steps.length-1)*100)+'%';qc.textContent=step<steps.length-1?('Étape '+(step+1)+' sur '+(steps.length-1)):'Votre liste';document.getElementById('qback').style.visibility=step?'visible':'hidden';if(step===steps.length-1)renderList();}
document.querySelectorAll('.qopt').forEach(b=>b.onclick=()=>{ans[b.dataset.q]=b.dataset.v;b.parentElement.querySelectorAll('.qopt').forEach(x=>x.classList.toggle('sel',x===b));setTimeout(()=>show(step+1),220);});
document.getElementById('qback').onclick=()=>show(step-1);
document.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(step-1);});
async function renderList(){const data=await(await fetch('assets/checklist.json')).json();
 const keep=data.filter(it=>!it[4]||Object.values(ans).includes(it[4]));
 const el=document.getElementById('list');el.innerHTML='';
 let sec='';keep.forEach(it=>{if(it[0]!==sec){sec=it[0];el.insertAdjacentHTML('beforeend','<h3>'+sec+'</h3>');}
  el.insertAdjacentHTML('beforeend','<label class="item"><input type="checkbox"> <span><b>'+it[1]+'</b><br><small>'+it[2]+'</small></span></label>');});
 document.getElementById('count').textContent=keep.length+' points adaptés à vos réponses.';}
document.getElementById('restart')?.addEventListener('click',()=>show(0));
document.getElementById('copy')?.addEventListener('click',async()=>{const left=[...document.querySelectorAll('#list .item')].filter(x=>!x.querySelector('input').checked).map(x=>x.innerText.trim()).join('\n');try{await navigator.clipboard.writeText(left);}catch(e){}});
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x===t));document.querySelectorAll('.ppanel').forEach(p=>p.hidden=p.dataset.panel!==t.dataset.cat);});
show(0);
