'use strict';
const config = window.SABAHSTATUS;
const $ = id => document.getElementById(id);
const records = config.demoMode ? config.demoIncidents : config.approvedIncidents;
const statusClass = {'Gangguan':'active','Pemulihan':'restoring','Dijadualkan':'scheduled','Pulih':'resolved'};
function safeUrl(value) {try {const u = new URL(value); return u.protocol === 'https:' ? u.href : null;} catch {return null;}}
function el(tag, text, cls) {const node=document.createElement(tag); if(text!==undefined) node.textContent=text; if(cls) node.className=cls; return node;}
function matches(record) {const q=$('search').value.trim().toLocaleLowerCase('ms');return (!q||[record.area,record.description,record.id].join(' ').toLocaleLowerCase('ms').includes(q))&&($('utility').value==='all'||record.utility===$('utility').value)&&($('status').value==='all'||record.status===$('status').value);}
function render() {
  const results=records.filter(matches);
  const active=r=>['Gangguan','Pemulihan','Belum disahkan'].includes(r.status);
  $('waterCount').textContent=records.filter(r=>r.utility==='Air'&&active(r)).length;
  $('powerCount').textContent=records.filter(r=>r.utility==='Elektrik'&&active(r)).length;
  $('resolvedCount').textContent=records.filter(r=>r.status==='Pulih').length;
  $('resultCount').textContent=`${results.length} rekod`;
  const list=$('records');list.replaceChildren();
  if(!results.length){list.append(el('div','Tiada rekod dijumpai. Status bekalan tidak diketahui.','empty'));return;}
  results.forEach(r=>{
    const article=el('article',undefined,'incident');const top=el('div',undefined,'incident-top');const title=el('div');title.append(el('h3',r.area),el('p',`${r.utility} · ${r.id}`,'muted'));top.append(title,el('span',r.status,'status '+(statusClass[r.status]||'')));article.append(top,el('p',r.description),el('p',`${r.verification} · ${r.updated}`,'muted'));
    const source=safeUrl(r.sourceUrl);if(!config.demoMode&&source){const a=el('a','Lihat sumber asal ↗');a.href=source;a.target='_blank';a.rel='noopener noreferrer';article.append(a);}
    const share=el('button','Kongsi melalui WhatsApp','secondary');share.type='button';share.addEventListener('click',()=>{const text=`${config.demoMode?'DEMO REKAAN — ':''}SabahStatus\n${r.area} · ${r.utility}\n${r.status}\n${r.description}\n${r.verification} · ${r.updated}${source?'\n'+source:''}\n${config.demoMode?'Bukan gangguan sebenar.':'Semak sumber rasmi.'}`;window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank','noopener,noreferrer');});article.append(share);list.append(article);
  });
}
['search','utility','status'].forEach(id=>$(id).addEventListener(id==='search'?'input':'change',render));
$('reset').addEventListener('click',()=>{$('search').value='';$('utility').value='all';$('status').value='all';render();});
$('reportForm').addEventListener('submit',e=>{e.preventDefault();if(!config.demoMode)return;const data=new FormData(e.currentTarget);$('reportResult').textContent=`Ujian berjaya: ${data.get('area')} · ${data.get('utility')} · ${data.get('issue')}. Ini hanya ujian; tiada data dihantar atau disimpan.`;$('reportResult').hidden=false;e.currentTarget.reset();});
if(!config.demoMode){$('modeNotice').textContent='PILOT TAWAU — Maklumat berdasarkan rekod yang telah disemak. Bukan status masa nyata.';$('reportForm').hidden=true;const url=safeUrl(config.reportFormUrl);$('reportIntro').textContent=url?'Laporan komuniti akan disemak sebelum sebarang penerbitan. Jangan masukkan maklumat peribadi.':'Borang laporan belum tersedia. Sila gunakan saluran rasmi.';if(url){$('liveForm').href=url;$('liveForm').hidden=false;}}
render();
