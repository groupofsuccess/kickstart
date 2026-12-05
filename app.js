/* RG Kick-Start v10 — Action First + Knowledge Control. Kod Guard asal kekal. */
(()=>{'use strict';
  const $=id=>document.getElementById(id);
  const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const terms=s=>String(s==null?'':s).replace(/\bBA\b/g,'Agent').replace(/\bBL\b/g,'Leader');
  const linkify=s=>esc(s).replace(/\n/g,'<br>');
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
  function hydrate(){if(!storeKey)return;try{const raw=safeStorageGet();if(raw){const o=JSON.parse(raw);if(o&&o.v===1&&Array.isArray(o.sessions)&&o.sessions.length){sessions=o.sessions.filter(s=>s&&/^[a-f0-9]{16}$/.test(s.id)).slice(0,12).map(s=>({id:s.id,name:String(s.name||'Prospek').slice(0,60),role:s.role==='BL'?'BL':'BA',history:(Array.isArray(s.history)?s.history:[]).slice(-18).map(h=>({who:h.who==='agent'?'agent':'prospect',text:String(h.text||'').slice(0,1500),editedAt:Number(h.editedAt)||0,recordedAt:Number(h.recordedAt)||0})),createdAt:Number(s.createdAt)||Date.now()}));role=o.role==='BL'?'BL':'BA';active=sessions.some(s=>s.id===o.active)?o.active:sessions[0]?.id;remember=true;}}}catch(_){/* Jika data rosak, mulakan sesi sementara. */}}
  function sessionSelect(){const el=$('ksSession');el.replaceChildren();sessions.forEach(s=>{const o=document.createElement('option');o.value=s.id;o.textContent=s.name;el.appendChild(o);});el.value=active;el.title='Setiap prospek mempunyai konteks berasingan.';}
  function roleRender(){$('ksBA').classList.toggle('selected',role==='BA');$('ksBL').classList.toggle('selected',role==='BL');$('ksBA').setAttribute('aria-pressed',role==='BA'?'true':'false');$('ksBL').setAttribute('aria-pressed',role==='BL'?'true':'false');}
  // Sejarah mencerminkan mesej sebenar, bukan cadangan yang belum dihantar.
  function renderHistory(){
    const el=$('ksHistory'),c=current(),all=c&&c.history||[];
    const offset=Math.max(0,all.length-18),h=all.slice(offset);
    if(!h.length){el.innerHTML='<p class="ks-quiet">Belum ada mesej direkodkan. Cadangan belum dianggap dihantar sehingga anda mengesahkan teks sebenar.</p>';return;}
    el.innerHTML=h.map((x,i)=>`<div class="ks-chat ${x.who==='agent'?'mine':'theirs'}" data-history-index="${offset+i}">
      <div class="ks-chat-meta"><span>${x.who==='agent'?'Anda hantar':'Mesej diterima'}</span><button type="button" class="ks-inline-edit" data-edit-message="${offset+i}" aria-label="Ubah mesej ini">Ubah</button></div>
      <p>${linkify(x.text)}</p>${x.editedAt?'<small class="ks-edited">Teks telah dibetulkan</small>':''}
    </div>`).join('');
    el.querySelectorAll('[data-edit-message]').forEach(b=>b.addEventListener('click',()=>editHistory(Number(b.dataset.editMessage))));
  }
  function editHistory(index){
    const c=current(),item=c&&c.history[index];if(!item)return;
    const wrap=$('ksHistory').querySelector(`[data-history-index="${index}"]`);if(!wrap)return;
    wrap.innerHTML=`<label for="ksEditHistory">Betulkan teks yang sebenarnya ${item.who==='agent'?'dihantar':'diterima'}</label>
      <textarea id="ksEditHistory" class="ks-edit-history" maxlength="1500" aria-label="Edit mesej sebenar">${esc(item.text)}</textarea>
      <div class="ks-action-row"><button type="button" class="ks-btn ks-primary" id="ksEditSave">Simpan pembetulan</button><button type="button" class="ks-btn ks-minor" id="ksEditCancel">Batal</button></div>`;
    const input=$('ksEditHistory');input.focus();input.setSelectionRange(input.value.length,input.value.length);
    $('ksEditCancel').addEventListener('click',renderHistory);
    $('ksEditSave').addEventListener('click',()=>{
      const actual=input.value.trim();if(!actual){notice('Teks mesej tidak boleh dikosongkan.',true);input.focus();return;}
      if(maybeInjection(actual)&&!confirm('Teks mungkin mengandungi maklumat peribadi. Sila padamkan sebelum disimpan. Teruskan?'))return;
      if(actual!==item.text){item.text=actual;item.editedAt=Date.now();persist();
        if(pending){pending=null;renderProposal();}
        notice('Kronologi dikemas kini. Cadangan seterusnya akan merujuk teks yang dibetulkan.');
      }
      renderHistory();
    });
  }
  function renderProposal(){
    const el=$('ksProposal');if(!pending){el.hidden=true;el.innerHTML='';return;}el.hidden=false;
    const r=pending.result,method=r.mode==='gemini'?'Cadangan Disediakan':'Panduan Asas';
    el.innerHTML=`<div class="ks-reply-heading"><div><span class="ks-label">CADANGAN RESPONS</span><h2>Apa patut saya balas?</h2></div><span class="ks-tag">${esc(method)}</span></div>
      <div class="ks-reply-text" id="ksReplyText">${linkify(terms(r.reply||''))}</div>
      <div class="ks-action-row"><button class="ks-btn ks-primary" id="ksCopy">Salin Balasan</button><button class="ks-btn ks-minor" id="ksDiscard">Buang cadangan</button></div>
      ${pending.isWorkQuestion?'<p class="ks-inline-note">Ini soalan kerja sendiri. Jawapan tidak dimasukkan ke dalam sejarah mesej prospek.</p>':`<div class="ks-actual-box"><label for="ksActualReply">Apa yang benar-benar anda hantar?</label>
        <p class="ks-help">Semak atau ubah teks di bawah jika ayat dalam WhatsApp berbeza. Hanya teks ini akan dimasukkan ke dalam sejarah.</p>
        <textarea id="ksActualReply" maxlength="1500" rows="4" aria-label="Mesej yang benar-benar dihantar">${esc(pending.actualReply)}</textarea>
        <button class="ks-btn ks-outline" id="ksSent">Rekod mesej telah dihantar</button></div>`}
      ${r.warning?`<p class="ks-inline-note">${esc(terms(r.warning))}</p>`:''}
      <details class="ks-explain"><summary>Kenapa balas begini? Apa langkah seterusnya?</summary><p><b>Sebab:</b> ${esc(terms(r.why||'Respons disesuaikan dengan soalan semasa.'))}</p><p><b>Selepas ini:</b> ${esc(terms(r.next||'Tunggu respons sebenar prospek sebelum meneruskan.'))}</p>${r.source?`<p class="ks-source">Rujukan: ${esc(terms(r.source))}</p>`:''}</details>`;
    $('ksCopy').addEventListener('click',()=>copyText(terms(r.reply||'')));
    if(!pending.isWorkQuestion){
    $('ksActualReply').addEventListener('input',e=>{pending.actualReply=e.target.value;});
    $('ksSent').addEventListener('click',()=>{
      const c=current(),actual=$('ksActualReply').value.trim();
      if(!actual){notice('Tampal atau tulis mesej sebenar yang telah dihantar dahulu.',true);$('ksActualReply').focus();return;}
      if(maybeInjection(actual)&&!confirm('Mesej mungkin mengandungi data peribadi. Padam butiran sensitif sebelum merekodkan. Teruskan?'))return;
      const t=Date.now();c.history.push({who:'prospect',text:pending.message,recordedAt:t},{who:'agent',text:actual,recordedAt:t});
      c.history=c.history.slice(-18);pending=null;$('ksMessage').value='';persist();renderProposal();renderHistory();
      $('ksOwnQuestion').checked=false;notice('Teks sebenar telah direkodkan. Mesej seterusnya akan menggunakan kronologi ini.');$('ksMessage').focus();
    });
    }
    $('ksDiscard').addEventListener('click',()=>{pending=null;renderProposal();notice('Cadangan dibuang. Tiada mesej direkodkan.');});
  }
  async function copyText(text){try{await navigator.clipboard.writeText(text);notice('Balasan telah disalin. Semak sebelum dihantar dalam WhatsApp.');}catch(_){const el=document.createElement('textarea');el.value=text;document.body.appendChild(el);el.select();try{document.execCommand('copy');notice('Balasan telah disalin.');}catch(_){notice('Pelayar tidak membenarkan salinan automatik. Sila salin teks secara manual.',true);}el.remove();}}
  function renderSessions(){sessionSelect();$('ksSave').checked=remember;renderHistory();renderProposal();roleRender();}
  function setRole(next){if(next===role)return;if(pending&&!confirm('Cadangan yang belum dihantar akan dibuang apabila menukar peranan. Teruskan?'))return;role=next;pending=null;$('ksOwnQuestion').checked=false;const c=current();if(c&&c.history.length){const n=blank();n.role=role;sessions.unshift(n);active=n.id;}else if(c)c.role=role;persist();renderSessions();renderExampleList();}
  function setTab(next){tab=next;for(const x of ['reply','examples']){$('ksTab_'+x).classList.toggle('on',x===next);$('ksTab_'+x).setAttribute('aria-selected',x===next?'true':'false');$('ksPanel_'+x).hidden=x!==next;}}
  function newSession(){if(pending&&!confirm('Cadangan belum disahkan hantar. Mulakan sesi baharu?'))return;const c=blank();sessions.unshift(c);sessions=sessions.slice(0,12);active=c.id;pending=null;$('ksMessage').value='';$('ksOwnQuestion').checked=false;persist();renderSessions();notice('Sesi baharu dibuat untuk prospek yang berbeza.');}
  function rename(){const c=current();if(!c)return;const newName=prompt('Nama ringkas sesi (elakkan nama penuh/telefon pelanggan):',c.name);if(newName==null)return;c.name=String(newName).trim().slice(0,60)||c.name;persist();sessionSelect();}
  function removeSession(){if(!confirm('Padam sesi ini daripada Kick-Start pada peranti ini?'))return;sessions=sessions.filter(s=>s.id!==active);if(!sessions.length)sessions=[blank()];active=sessions[0].id;pending=null;$('ksMessage').value='';persist();renderSessions();notice('Sesi dipadam.');}
  function maybeInjection(raw){return /password|kata laluan|OTP|no\.?(?: kad| ic| kp)|mykad|[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}|\b(?:\+?60|0)1\d[\s-]?(?:\d[\s-]?){7,9}\b|\b\d{6}-?\d{2}-?\d{4}\b/i.test(raw);}
  async function generate(){if(loading)return;const c=current();const text=$('ksMessage').value.trim();if(text.length<3){notice('Tampal mesej atau soalan kerja terlebih dahulu.',true);return;}if(text.length>2800){notice('Mesej terlalu panjang. Had maksimum ialah 2,800 aksara.',true);return;}
    if(maybeInjection(text)){
      if(!confirm('Mesej mungkin mengandungi data peribadi atau sensitif. Pastikan maklumat tersebut dibuang sebelum diproses. Teruskan?'))return;
    }
    loading=true;$('ksGenerate').disabled=true;$('ksGenerate').textContent='Sedang menyediakan…';showProgress('Mencari panduan berkaitan dan menyediakan respons…');notice('');
    try{const r=await window.KS_API.call('apiKSReply',[window.KS_guardSession,{role,business:'Singer',message:text,history:c.history.slice(-12)}]);if(!r||!r.reply)throw Error('Respons kosong.');
      pending={message:text,result:r,actualReply:terms(r.reply||'').slice(0,1500),isWorkQuestion:$('ksOwnQuestion').checked};renderProposal();showProgress('');$('ksProposal').scrollIntoView({behavior:'smooth',block:'start'});
    }catch(err){showProgress('');const msg=String(err&&err.message||'Tidak dapat menjana balasan.');notice(msg,true);if(/^RG Access Guard:/i.test(msg)&&typeof window.KS_accessDenied==='function')window.KS_accessDenied(msg);}
    finally{loading=false;$('ksGenerate').disabled=false;$('ksGenerate').textContent='Cadangkan Balasan';}
  }
  // Fasa diterangkan secara visual dan teks; warna sahaja bukan satu-satunya petunjuk.
  const PHASES={
    approach:['Pendekatan','Approaching','Membuka ruang berbual dengan sopan.'],
    rapport:['Bina hubungan','Rapport','Membina keselesaan dan kepercayaan.'],
    discovery:['Kenal pasti keperluan','Fact Finding','Mendengar masalah, kegunaan dan kemampuan pelanggan.'],
    presentation:['Penerangan produk','Pitching','Mencadangkan penyelesaian berdasarkan keperluan.'],
    objection:['Kendalikan bantahan','Handling Objection','Fahami keraguan sebelum memberikan jawapan.'],
    closing:['Dapatkan persetujuan','Closing','Mengesahkan kefahaman dan keputusan tanpa paksaan.'],
    registration:['Pendaftaran & proses','Proses kerja','Mengikuti langkah dan status rasmi perniagaan.'],
    onboarding:['Bimbingan awal','Onboarding','Membantu Agent memulakan aktiviti dengan yakin.'],
    coaching:['Bimbingan Leader','Coaching','Mengenal pasti halangan dan tindakan yang mampu dibuat.'],
    followup:['Susulan','Follow-up','Menjaga kesinambungan dengan izin dan hormat.'],
    aftersales:['Selepas jualan','After-sales','Menjaga pelanggan serta menyemak urusan selesai.']
  };
  const LINK_FIELDS={
    PAUTAN_KATALOG:['Pautan katalog','Tampal pautan katalog rasmi yang sedang digunakan'],
    PAUTAN_PENERANGAN:['Pautan penerangan peluang','Tampal pautan penerangan rasmi yang masih aktif'],
    PAUTAN_PENDAFTARAN:['Pautan pendaftaran','Tampal pautan pendaftaran rasmi yang diluluskan']
  };
  function templateTokens(text){return [...new Set([...String(text||'').matchAll(/\{\{(PAUTAN_[A-Z_]+)\}\}/g)].map(m=>m[1]))].filter(t=>LINK_FIELDS[t]);}
  function exampleHTML(text){return linkify(terms(text)).replace(/\{\{(PAUTAN_[A-Z_]+)\}\}/g,(_,k)=>`<span class="ks-empty-link">[${esc(LINK_FIELDS[k]?.[0]||'Pautan')} — isi sendiri]</span>`);}
  function phaseBadge(stage){const label=PHASES[stage]||PHASES.approach;return `<span class="ks-phase-pill ks-stage-${esc(stage)}" title="${esc(label[1]+': '+label[2])}">${esc(label[0])}</span>`;}
  function copyExample(text){
    const tokens=templateTokens(text);
    let output=terms(text);
    for(const tok of tokens){
      const input=$('ksLink_'+tok),value=String(input?.value||'').trim();
      if(!value){notice('Isi '+LINK_FIELDS[tok][0].toLowerCase()+' sebelum menyalin respons ini.',true);input?.focus();return;}
      try{const u=new URL(value);if(u.protocol!=='https:'||!u.hostname||u.username||u.password)throw new Error('Invalid HTTPS');}
      catch(_){notice('Masukkan pautan HTTPS yang sah daripada sumber rasmi.',true);input?.focus();return;}
      output=output.replaceAll('{{'+tok+'}}',value);
    }
    copyText(output);
  }
  function renderExampleList(){
    const root=$('ksExampleList'),eligible=sourceExamples.filter(e=>e.role===role);
    if(!eligible.some(x=>x.id===exampleId))exampleId=eligible[0]?.id||'';
    root.replaceChildren();
    for(const group of [
      {key:'Perjalanan A–Z',title:'Perjalanan A–Z',desc:'Ikuti keseluruhan perbualan dan langkah kerja.'},
      {key:'Latih bantahan',title:'Latihan mengendalikan bantahan',desc:'Pilih satu situasi, baca respons dan cuba sendiri.'}
    ]){
      const items=eligible.filter(e=>(e.category||'Perjalanan A–Z')===group.key);if(!items.length)continue;
      const block=document.createElement('section');block.className='ks-example-group';
      const heading=document.createElement('div');heading.className='ks-example-group-heading';
      heading.innerHTML=`<h3>${esc(group.title)}</h3><p>${esc(group.desc)}</p>`;
      const choices=document.createElement('div');choices.className='ks-example-group-picks';
      for(const e of items){
        const btn=document.createElement('button');btn.type='button';
        btn.className='ks-example-pick'+(e.id===exampleId?' on':'');
        btn.setAttribute('aria-pressed',e.id===exampleId?'true':'false');
        btn.textContent=terms(e.title);
        btn.addEventListener('click',()=>{
          if(e.id===exampleId)return;
          exampleId=e.id;renderExampleList();
          $('ksExampleContent').scrollIntoView({behavior:'smooth',block:'start'});
        });choices.appendChild(btn);
      }
      block.append(heading,choices);root.appendChild(block);
    }
    const example=sourceExamples.find(e=>e.id===exampleId),view=$('ksExampleContent');
    if(!example){view.innerHTML='<p>Belum ada contoh untuk peranan ini.</p>';return;}
    const stages=[...new Set(example.turns.map(t=>t.stage).filter(x=>PHASES[x]))];
    const allText=example.turns.map(t=>t.text).join('\n');
    const placeholders=templateTokens(allText);
    const linkInputs=placeholders.length?`<div class="ks-links-box"><div class="ks-links-head"><strong>Pautan yang anda isi sendiri</strong><p>Hanya digunakan apabila menyalin contoh berkaitan. Tidak disimpan oleh portal.</p></div><div class="ks-link-fields">${placeholders.map(k=>`<label for="ksLink_${k}">${esc(LINK_FIELDS[k][0])}<input id="ksLink_${k}" type="url" inputmode="url" placeholder="https://..." spellcheck="false" autocomplete="off"/></label>`).join('')}</div></div>`:'';
    const usedLegend=stages.map(s=>`<span class="ks-legend-item">${phaseBadge(s)}<span class="ks-legend-english">${esc(PHASES[s][1])}</span></span>`).join('');
    view.innerHTML=`<div class="ks-example-head"><span class="ks-example-type">${esc(example.category||'Perjalanan A–Z')}</span><h2>${esc(terms(example.title))}</h2><p>${esc(terms(example.subtitle))}</p></div>
      <div class="ks-stage-guide"><strong>Peringkat dalam contoh ini</strong><div class="ks-stage-legend">${usedLegend}</div><p>Perhatikan bagaimana setiap mesej bergerak daripada satu peringkat ke peringkat berikutnya. Susunannya boleh berulang mengikut respons sebenar.</p></div>
      ${example.statusNote?`<p class="ks-example-status">${esc(terms(example.statusNote))}</p>`:''}
      ${linkInputs}
      <div class="ks-story">${example.turns.map((t,i)=>{
        const phase=PHASES[t.stage]?t.stage:'approach';
        if(t.who==='action')return `<div class="ks-story-action ks-phase-border ks-stage-${esc(phase)}">${phaseBadge(phase)}<b>LANGKAH PRAKTIKAL</b><p>${esc(terms(t.text))}</p></div>`;
        return `<div class="ks-story-row ks-phase-border ks-stage-${esc(phase)} ${t.who==='agent'?'own':''}"><div class="ks-story-meta"><span>${t.who==='agent'?(example.role==='BL'?'Leader':'Agent'):(example.role==='BL'?'Calon / Agent':'Pelanggan')}</span>${phaseBadge(phase)}</div><div class="ks-story-bubble">${exampleHTML(t.text)}</div>${t.who==='agent'?`<button type="button" class="ks-inline-copy" data-example-copy="${i}">Salin respons</button>`:''}${t.note?`<details class="ks-story-why"><summary>Mengapa respons ini?</summary><p>${esc(terms(t.note))}</p></details>`:''}</div>`;
      }).join('')}</div>
      <div class="ks-example-finish"><p><strong>Apa yang boleh dipelajari:</strong> ${esc(terms(example.outcome))}</p><p>Simulasi bukan peraturan rasmi. Sahkan semua harga, kontrak, syarat dan proses dengan syarikat masing-masing.</p><button type="button" class="ks-btn ks-outline" id="ksTryExample">Cuba situasi ini di Balas Sekarang</button></div>`;
    view.querySelectorAll('[data-example-copy]').forEach(button=>button.addEventListener('click',()=>{
      const t=example.turns[Number(button.dataset.exampleCopy)];if(t)copyExample(t.text);
    }));
    $('ksTryExample').addEventListener('click',()=>{
      if(pending&&!confirm('Cadangan yang belum direkodkan akan dibuang jika menggantikan mesej semasa. Teruskan?'))return;
      const first=example.turns.find(t=>t.who==='prospect');if(!first)return;
      pending=null;renderProposal();
      $('ksMessage').value=first.text;$('ksOwnQuestion').checked=false;setTab('reply');
      $('ksMessage').focus();$('ksMessage').scrollIntoView({behavior:'smooth',block:'center'});
      notice('Situasi contoh telah diisi. Ubah mengikut mesej sebenar sebelum mendapatkan cadangan.');
    });
  }
  function wire(){
    $('ksBA').addEventListener('click',()=>setRole('BA'));$('ksBL').addEventListener('click',()=>setRole('BL'));
    $('ksTab_reply').addEventListener('click',()=>setTab('reply'));$('ksTab_examples').addEventListener('click',()=>setTab('examples'));
    $('ksGenerate').addEventListener('click',generate);$('ksNew').addEventListener('click',newSession);$('ksRename').addEventListener('click',rename);$('ksDelete').addEventListener('click',removeSession);
    $('ksSession').addEventListener('change',e=>{active=e.target.value;pending=null;$('ksOwnQuestion').checked=false;role=current().role;persist();renderSessions();renderExampleList();notice('Sesi prospek telah ditukar.');});
    $('ksSave').addEventListener('change',e=>{remember=!!e.target.checked;persist();notice(remember?'Sejarah disimpan dalam pelayar peranti ini, bukan Google Sheets atau peranti lain.':'Simpanan peranti telah dimatikan; salinan yang disimpan dalam pelayar dipadam.');});
    $('ksMessage').addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key==='Enter'){e.preventDefault();generate();}});
    $('ksPrivacy').addEventListener('click',()=>{$('ksPrivacyPanel').hidden=!$('ksPrivacyPanel').hidden;});
    document.querySelectorAll('[data-sample]').forEach(b=>b.addEventListener('click',()=>{$('ksMessage').value=b.dataset.sample;$('ksOwnQuestion').checked=/^Leader:/.test(b.textContent||'');$('ksMessage').focus();setTab('reply');}));
  }
  let started=false;
  window.KS_boot=async prefetched=>{
    if(started)return;started=true;storeKey=sessionKey();hydrate();if(!sessions.length){const c=blank();sessions=[c];active=c.id;}
    wire();renderSessions();renderExampleList();setTab('reply');
    $('ksAppRoot').classList.remove('ks-loading');
    // Rujukan teknikal diproses di backend mengikut pertanyaan.
  };
})();
