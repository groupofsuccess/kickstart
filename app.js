/* RG Kick-Start v10 — Action First + Knowledge Control. Kod Guard asal kekal. */
(()=>{'use strict';
  const $=id=>document.getElementById(id);
  const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const linkify=s=>esc(s).replace(/(https:\/\/(?:bit\.ly\/(?:singerbusiness|singercatalogue)))/g,'<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>').replace(/\n/g,'<br>');
  const sessionKey=()=>('RG_KICKSTART_V9_SAVED_'+String(window.KS_guardSession||'').slice(-16));
  let storeKey='',library={modules:[],guides:[]},role='BA',tab='reply',active='';
  let sessions=[],remember=false,pending=null,loading=false;
  let exampleId='ba-firstsale';
  const sourceExamples=Array.isArray(window.KS_EXAMPLES)?window.KS_EXAMPLES:[];
  function uid(){const b=new Uint8Array(8);crypto.getRandomValues(b);return Array.from(b,x=>x.toString(16).padStart(2,'0')).join('');}
  function notice(s,error=false){const el=$('ksNotice');el.textContent=s||'';el.hidden=!s;el.classList.toggle('bad',error);}
  function showProgress(s){const el=$('ksProgress');el.textContent=s||'';el.hidden=!s;}
  function current(){return sessions.find(s=>s.id===active)||sessions[0];}
  function blank(){return {id:uid(),name:'Prospek '+(sessions.length+1),role,history:[],createdAt:Date.now()};}
  function safeStorageGet(){try{return localStorage.getItem(storeKey);}catch(_){return null;}}
  function persist(){if(!storeKey)return;try{if(remember)localStorage.setItem(storeKey,JSON.stringify({v:1,role,active,sessions:sessions.slice(0,12).map(s=>({id:s.id,name:s.name,role:s.role,history:s.history.slice(-18),createdAt:s.createdAt}))}));else localStorage.removeItem(storeKey);}catch(_){notice('Simpanan peranti tidak tersedia. Sesi kekal sementara halaman ini dibuka.',true);}}
  function hydrate(){if(!storeKey)return;try{const raw=safeStorageGet();if(raw){const o=JSON.parse(raw);if(o&&o.v===1&&Array.isArray(o.sessions)&&o.sessions.length){sessions=o.sessions.filter(s=>s&&/^[a-f0-9]{16}$/.test(s.id)).slice(0,12).map(s=>({id:s.id,name:String(s.name||'Prospek').slice(0,60),role:s.role==='BL'?'BL':'BA',history:(Array.isArray(s.history)?s.history:[]).slice(-18).map(h=>({who:h.who==='agent'?'agent':'prospect',text:String(h.text||'').slice(0,1500)})),createdAt:Number(s.createdAt)||Date.now()}));role=o.role==='BL'?'BL':'BA';active=sessions.some(s=>s.id===o.active)?o.active:sessions[0]?.id;remember=true;}}}catch(_){/* Jika data rosak, mulakan sesi sementara. */}}
  function sessionSelect(){const el=$('ksSession');el.replaceChildren();sessions.forEach(s=>{const o=document.createElement('option');o.value=s.id;o.textContent=s.name;el.appendChild(o);});el.value=active;el.title='Setiap prospek mempunyai konteks berasingan.';}
  function roleRender(){$('ksBA').classList.toggle('selected',role==='BA');$('ksBL').classList.toggle('selected',role==='BL');$('ksBA').setAttribute('aria-pressed',role==='BA'?'true':'false');$('ksBL').setAttribute('aria-pressed',role==='BL'?'true':'false');$('ksRoleDesc').textContent=role==='BL'?'Rekrut → daftar ACAS → bimbing BA → jualan pertama.':'Pertanyaan pelanggan → produk → permohonan → selepas jualan.';}
  function renderHistory(){const el=$('ksHistory'),c=current();const h=(c&&c.history||[]).slice(-10);if(!h.length){el.innerHTML='<p class="ks-quiet">Belum ada mesej yang disahkan dihantar. Cadangan AI tidak dianggap dihantar sehingga anda menekan “Saya sudah hantar”.</p>';return;}el.innerHTML=h.map(x=>`<div class="ks-chat ${x.who==='agent'?'mine':'theirs'}"><span>${x.who==='agent'?'Anda hantar':'Prospek'}</span><p>${linkify(x.text)}</p></div>`).join('');}
  function renderProposal(){const el=$('ksProposal');if(!pending){el.hidden=true;el.innerHTML='';return;}el.hidden=false;
    const r=pending.result,method=r.mode==='gemini'?'Cadangan Gemini AI':'Panduan Asas (tanpa AI)';
    el.innerHTML=`<div class="ks-reply-heading"><div><span class="ks-label">CADANGAN RESPONS</span><h2>Apa patut saya balas?</h2></div><span class="ks-tag">${esc(method)}</span></div>
      <div class="ks-reply-text" id="ksReplyText">${linkify(r.reply||'')}</div>
      <div class="ks-action-row"><button class="ks-btn ks-primary" id="ksCopy">Salin Balasan</button><button class="ks-btn ks-outline" id="ksSent">Saya sudah hantar</button><button class="ks-btn ks-minor" id="ksDiscard">Buang cadangan</button></div>
      ${r.warning?`<p class="ks-inline-note">${esc(r.warning)}</p>`:''}
      <details class="ks-explain"><summary>Kenapa balas begini? Apa langkah seterusnya?</summary><p><b>Sebab:</b> ${esc(r.why||'Respons disesuaikan dengan soalan semasa.')}</p><p><b>Selepas ini:</b> ${esc(r.next||'Tunggu respons sebenar prospek sebelum meneruskan.')}</p>${r.source?`<p class="ks-source">Rujukan: ${esc(r.source)}</p>`:''}</details>`;
    $('ksCopy').addEventListener('click',()=>copyText(r.reply||''));
    $('ksSent').addEventListener('click',()=>{const c=current();c.history.push({who:'prospect',text:pending.message},{who:'agent',text:r.reply||''});c.history=c.history.slice(-18);pending=null;$('ksMessage').value='';persist();renderProposal();renderHistory();notice('Perbualan dikemas kini. Tampal jawapan prospek seterusnya untuk sambung.');$('ksMessage').focus();});
    $('ksDiscard').addEventListener('click',()=>{pending=null;renderProposal();notice('Cadangan dibuang. Tiada mesej disimpan ke sejarah.');});
  }
  async function copyText(text){try{await navigator.clipboard.writeText(text);notice('Balasan telah disalin. Semak sebelum dihantar dalam WhatsApp.');}catch(_){const el=document.createElement('textarea');el.value=text;document.body.appendChild(el);el.select();try{document.execCommand('copy');notice('Balasan telah disalin.');}catch(_){notice('Pelayar tidak membenarkan salinan automatik. Sila salin teks secara manual.',true);}el.remove();}}
  function renderSessions(){sessionSelect();$('ksSave').checked=remember;renderHistory();renderProposal();roleRender();}
  function setRole(next){if(next===role)return;if(pending&&!confirm('Cadangan yang belum dihantar akan dibuang apabila menukar peranan. Teruskan?'))return;role=next;pending=null;const c=current();if(c&&c.history.length){const n=blank();n.role=role;sessions.unshift(n);active=n.id;}else if(c)c.role=role;persist();renderSessions();renderExampleList();}
  function setTab(next){tab=next;for(const x of ['reply','examples']){$('ksTab_'+x).classList.toggle('on',x===next);$('ksTab_'+x).setAttribute('aria-selected',x===next?'true':'false');$('ksPanel_'+x).hidden=x!==next;}}
  function newSession(){if(pending&&!confirm('Cadangan belum disahkan hantar. Mulakan sesi baharu?'))return;const c=blank();sessions.unshift(c);sessions=sessions.slice(0,12);active=c.id;pending=null;$('ksMessage').value='';persist();renderSessions();notice('Sesi baharu dibuat untuk prospek yang berbeza.');}
  function rename(){const c=current();if(!c)return;const newName=prompt('Nama ringkas sesi (elakkan nama penuh/telefon pelanggan):',c.name);if(newName==null)return;c.name=String(newName).trim().slice(0,60)||c.name;persist();sessionSelect();}
  function removeSession(){if(!confirm('Padam sesi ini daripada Kick-Start pada peranti ini?'))return;sessions=sessions.filter(s=>s.id!==active);if(!sessions.length)sessions=[blank()];active=sessions[0].id;pending=null;$('ksMessage').value='';persist();renderSessions();notice('Sesi dipadam.');}
  function maybeInjection(raw){return /password|kata laluan|OTP|no\.?(?: kad| ic| kp)|mykad|[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}|\b(?:\+?60|0)1\d[\s-]?(?:\d[\s-]?){7,9}\b|\b\d{6}-?\d{2}-?\d{4}\b/i.test(raw);}
  async function generate(){if(loading)return;const c=current();const text=$('ksMessage').value.trim();if(text.length<3){notice('Tampal mesej atau soalan kerja terlebih dahulu.',true);return;}if(text.length>2800){notice('Mesej terlalu panjang. Had maksimum ialah 2,800 aksara.',true);return;}
    if(maybeInjection(text)){
      if(!confirm('Mesej mungkin mengandungi data peribadi atau sensitif. Pastikan maklumat tersebut dibuang sebelum dihantar ke AI. Teruskan?'))return;
    }
    loading=true;$('ksGenerate').disabled=true;$('ksGenerate').textContent='Sedang menyediakan…';showProgress('Mencari panduan berkaitan dan menyediakan respons…');notice('');
    try{const r=await window.KS_API.call('apiKSReply',[window.KS_guardSession,{role,business:'Singer',message:text,history:c.history.slice(-12)}]);if(!r||!r.reply)throw Error('Respons kosong.');
      pending={message:text,result:r};renderProposal();showProgress('');$('ksProposal').scrollIntoView({behavior:'smooth',block:'start'});
    }catch(err){showProgress('');const msg=String(err&&err.message||'Tidak dapat menjana balasan.');notice(msg,true);if(/^RG Access Guard:/i.test(msg)&&typeof window.KS_accessDenied==='function')window.KS_accessDenied(msg);}
    finally{loading=false;$('ksGenerate').disabled=false;$('ksGenerate').textContent='Cadangkan Balasan';}
  }
  function renderExampleList(){const root=$('ksExampleList'),eligible=sourceExamples.filter(e=>e.role===role);if(!eligible.some(x=>x.id===exampleId))exampleId=eligible[0]?.id||'';
    root.replaceChildren();eligible.forEach(e=>{const btn=document.createElement('button');btn.className='ks-example-pick'+(e.id===exampleId?' on':'');btn.textContent=e.title;btn.addEventListener('click',()=>{exampleId=e.id;renderExampleList();});root.appendChild(btn);});
    const example=sourceExamples.find(e=>e.id===exampleId);const view=$('ksExampleContent');if(!example){view.innerHTML='<p>Belum ada contoh untuk peranan ini.</p>';return;}
    view.innerHTML=`<div class="ks-example-head"><h2>${esc(example.title)}</h2><p>${esc(example.subtitle)}</p></div><div class="ks-story">${example.turns.map((t,i)=>{
      if(t.who==='action')return `<div class="ks-story-action"><b>TINDAKAN SEBENAR</b><p>${esc(t.text)}</p></div>`;
      return `<div class="ks-story-row ${t.who==='agent'?'own':''}"><span>${t.who==='agent'?(example.role==='BL'?'Business Leader':'Business Agent'):(example.role==='BL'?'Calon BA':'Pelanggan')}</span><div>${linkify(t.text)}</div>${t.who==='agent'?`<button class="ks-inline-copy" data-example-copy="${i}">Salin respons</button>`:''}${t.note?`<details class="ks-story-why"><summary>Kenapa begini?</summary><p>${esc(t.note)}</p></details>`:''}</div>`;
    }).join('')}</div><p class="ks-inline-note">${esc(example.outcome)} Semua nama dan situasi hanyalah contoh; semak prosedur rasmi sebelum melaksanakan tindakan.</p>`;
    view.querySelectorAll('[data-example-copy]').forEach(button=>button.addEventListener('click',()=>{const t=example.turns[Number(button.dataset.exampleCopy)];if(t)copyText(t.text);}));
  }
  function wire(){
    $('ksBA').addEventListener('click',()=>setRole('BA'));$('ksBL').addEventListener('click',()=>setRole('BL'));
    $('ksTab_reply').addEventListener('click',()=>setTab('reply'));$('ksTab_examples').addEventListener('click',()=>setTab('examples'));
    $('ksGenerate').addEventListener('click',generate);$('ksNew').addEventListener('click',newSession);$('ksRename').addEventListener('click',rename);$('ksDelete').addEventListener('click',removeSession);
    $('ksSession').addEventListener('change',e=>{active=e.target.value;pending=null;role=current().role;persist();renderSessions();renderExampleList();notice('Sesi prospek telah ditukar.');});
    $('ksSave').addEventListener('change',e=>{remember=!!e.target.checked;persist();notice(remember?'Sesi disimpan pada pelayar ini sahaja; bukan pada peranti lain.':'Simpanan perbualan pada peranti ini dimatikan dan dipadam.');});
    $('ksMessage').addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key==='Enter'){e.preventDefault();generate();}});
    $('ksPrivacy').addEventListener('click',()=>{$('ksPrivacyPanel').hidden=!$('ksPrivacyPanel').hidden;});
    document.querySelectorAll('[data-sample]').forEach(b=>b.addEventListener('click',()=>{$('ksMessage').value=b.dataset.sample;$('ksMessage').focus();setTab('reply');}));
  }
  let started=false;
  window.KS_boot=async prefetched=>{
    if(started)return;started=true;storeKey=sessionKey();hydrate();if(!sessions.length){const c=blank();sessions=[c];active=c.id;}
    wire();renderSessions();renderExampleList();setTab('reply');
    $('ksAppRoot').classList.remove('ks-loading');
    // v10 tidak memuatkan keseluruhan modul lama ke pelayar. Semua carian
    // berlaku di backend apabila pengguna benar-benar meminta respons.
    $('ksKnowledgeStatus').textContent='Semakan rujukan Singer dijalankan pada backend apabila diperlukan.';
    try{
      const k=await window.KS_API.call('apiKSHealth',[window.KS_guardSession]);
      $('ksKnowledgeStatus').textContent=k&&k.ready
        ?'Knowledge Base Singer aktif · '+k.active+' rujukan layak digunakan · '+k.unverified+' memerlukan semakan.'
        :'Knowledge Base belum disediakan · respons teknikal akan meminta semakan rasmi.';
    }catch(_){$('ksKnowledgeStatus').textContent='Status knowledge base tidak tersedia. Respons teknikal tidak boleh dianggap telah disahkan.';}
  };
})();
