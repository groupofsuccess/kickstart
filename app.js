/* Sales Kick-Start — Guided Recruitment and action-oriented replies. Kod Guard asal kekal. */
(()=>{'use strict';
  const $=id=>document.getElementById(id);
  const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const terms=s=>String(s==null?'':s).replace(/\bBA\b/g,'Agent').replace(/\bBL\b/g,'Leader');
  const linkify=s=>esc(s).replace(/\n/g,'<br>');
  const sessionKey=()=>('RG_KICKSTART_V9_SAVED_'+String(window.KS_guardSession||'').slice(-16));
  let storeKey='',library={modules:[],guides:[]},role='BA',tab='reply',active='';
  let sessions=[],remember=false,pending=null,loading=false;
  // Pengekalan sesi: tiada mesej sebenar digantikan dengan cadangan yang belum dihantar.
  const MAX_SAVED_MESSAGES=80, CONTEXT_MAX_CHARS=32000, CONTEXT_HEAD=6;
  function contextFor(history){
    const all=Array.isArray(history)?history:[];
    const selected=new Map();
    let budget=CONTEXT_MAX_CHARS;
    function add(i){
      if(selected.has(i)||!all[i]||!all[i].text)return false;
      const text=String(all[i].text).slice(0,1200),cost=text.length+60;
      if(cost>budget)return false;
      selected.set(i,{index:i,who:all[i].who,text,seq:i+1});budget-=cost;
      return true;
    }
    // Keep the opening context and most recent dialogue. Reserve room for
    // important intermediate turns when very long chats are truncated.
    for(let i=0;i<Math.min(CONTEXT_HEAD,all.length);i++)add(i);
    const reserve=all.length>30?Math.min(4000,Math.floor(budget/5)):0;
    for(let i=all.length-1;i>=CONTEXT_HEAD;i--){
      const x=all[i];if(!x||!x.text)continue;
      const cost=String(x.text).slice(0,1200).length+60;
      if(cost>Math.max(0,budget-reserve))break;
      add(i);
    }
    // Preserve select intermediate evidence (and the question immediately
    // preceding it), not an AI-created summary that may distort facts.
    const salient=/(?:nama saya|panggil saya|threads|facebook|tiktok|instagram|dari mana|jumpa.*mana|bajet|budget|\bRM\s*\d|model|produk|dokumen|status|permohonan|sudah|dah hantar|dah buat|tak menjadi|setuju|tak setuju|mahal|kontrak|pemasangan|first sale|jualan pertama)/i;
    let pairs=0;
    for(let i=all.length-1;i>=CONTEXT_HEAD&&pairs<10;i--){
      if(selected.has(i)||!all[i]||!salient.test(String(all[i].text||'')))continue;
      if(i>0&&all[i].who==='prospect'&&all[i-1]&&all[i-1].who==='agent'&&!selected.has(i-1)){
        const cost=String(all[i-1].text||'').slice(0,1200).length+60;
        if(cost<=budget)add(i-1);
      }
      if(add(i))pairs++;
    }
    // Fill spare budget with the newest remaining turns.
    for(let i=all.length-1;i>=CONTEXT_HEAD;i--){
      if(selected.has(i)||!all[i]||!all[i].text)continue;
      if(String(all[i].text).slice(0,1200).length+60<=budget)add(i);
    }
    const items=[...selected.values()].sort((a,b)=>a.index-b.index);
    return {history:items.map(({who,text,seq})=>({who,text,seq})),total:all.length,omitted:all.length-items.length};
  }
  const sourceExamples=Array.isArray(window.KS_EXAMPLES)?window.KS_EXAMPLES:[];
  const sourceBranches=Array.isArray(window.KS_BRANCHES)?window.KS_BRANCHES:[];
  function uid(){const b=new Uint8Array(8);crypto.getRandomValues(b);return Array.from(b,x=>x.toString(16).padStart(2,'0')).join('');}
  function notice(s,error=false){const el=$('ksNotice');el.textContent=s||'';el.hidden=!s;el.classList.toggle('bad',error);}
  function showProgress(s){const el=$('ksProgress');el.textContent=s||'';el.hidden=!s;}
  function current(){return sessions.find(s=>s.id===active)||sessions[0];}
  function blank(){return {id:uid(),name:'Prospek '+(sessions.length+1),role,history:[],createdAt:Date.now()};}
  function safeStorageGet(){try{return localStorage.getItem(storeKey);}catch(_){return null;}}
  function persist(){if(!storeKey)return false;try{if(remember)localStorage.setItem(storeKey,JSON.stringify({v:1,role,active,sessions:sessions.slice(0,12).map(s=>({id:s.id,name:s.name,role:s.role,history:s.history.slice(-MAX_SAVED_MESSAGES),createdAt:s.createdAt}))}));else localStorage.removeItem(storeKey);return true;}catch(_){notice('Simpanan peranti tidak tersedia. Sesi kekal sementara halaman ini dibuka.',true);return false;}}
  function hydrate(){if(!storeKey)return;try{const raw=safeStorageGet();if(raw){const o=JSON.parse(raw);if(o&&o.v===1&&Array.isArray(o.sessions)&&o.sessions.length){sessions=o.sessions.filter(s=>s&&/^[a-f0-9]{16}$/.test(s.id)).slice(0,12).map(s=>({id:s.id,name:String(s.name||'Prospek').slice(0,60),role:s.role==='BL'?'BL':'BA',history:(Array.isArray(s.history)?s.history:[]).slice(-MAX_SAVED_MESSAGES).map(h=>({who:h.who==='agent'?'agent':'prospect',text:String(h.text||'').slice(0,1500),editedAt:Number(h.editedAt)||0,recordedAt:Number(h.recordedAt)||0})),createdAt:Number(s.createdAt)||Date.now()}));role=o.role==='BL'?'BL':'BA';active=sessions.some(s=>s.id===o.active)?o.active:sessions[0]?.id;remember=true;}}}catch(_){/* Jika data rosak, mulakan sesi sementara. */}}
  function sessionSelect(){const el=$('ksSession');el.replaceChildren();sessions.forEach(s=>{const o=document.createElement('option');o.value=s.id;o.textContent=s.name;el.appendChild(o);});el.value=active;el.title='Setiap prospek mempunyai konteks berasingan.';}
  function roleRender(){$('ksBA').classList.toggle('selected',role==='BA');$('ksBL').classList.toggle('selected',role==='BL');$('ksBA').setAttribute('aria-pressed',role==='BA'?'true':'false');$('ksBL').setAttribute('aria-pressed',role==='BL'?'true':'false');}
  // Sejarah mencerminkan mesej sebenar, bukan cadangan yang belum dihantar.
  function renderHistory(){
    const el=$('ksHistory'),c=current(),all=c&&c.history||[];
    const offset=0,h=all;
    if(!h.length){el.innerHTML='<p class="ks-quiet">Belum ada mesej direkodkan. Cadangan belum dianggap dihantar sehingga anda mengesahkan teks sebenar.</p>';return;}
    el.innerHTML=h.map((x,i)=>`<div class="ks-chat ${x.who==='agent'?'mine':'theirs'}" data-history-index="${offset+i}">
      <div class="ks-chat-meta"><span>${x.who==='agent'?'Anda hantar':'Mesej diterima'}</span><div class="ks-chat-actions"><button type="button" class="ks-inline-edit" data-edit-message="${offset+i}" aria-label="Ubah mesej ini">Ubah</button><button type="button" class="ks-inline-delete" data-delete-message="${offset+i}" aria-label="Padam mesej ini daripada sejarah">Padam</button></div></div>
      <p>${linkify(x.text)}</p>${x.editedAt?'<small class="ks-edited">Teks telah dibetulkan</small>':''}
    </div>`).join('');
    el.querySelectorAll('[data-edit-message]').forEach(b=>b.addEventListener('click',()=>editHistory(Number(b.dataset.editMessage))));
    el.querySelectorAll('[data-delete-message]').forEach(b=>b.addEventListener('click',()=>deleteHistoryMessage(Number(b.dataset.deleteMessage))));
  }
  function deleteHistoryMessage(index){
    const c=current();
    if(!c||!Number.isInteger(index)||index<0||index>=c.history.length)return;
    const item=c.history[index];
    const warning='Padam mesej '+(item.who==='agent'?'yang anda hantar':'yang diterima')+' ini daripada sejarah Kick-Start?\n\nMesej di WhatsApp tidak akan terpadam.'+
      (pending&&pending.sessionId===c.id?'\n\nCadangan yang belum selesai direkodkan juga akan dibatalkan.':'');
    if(!confirm(warning))return;
    c.history.splice(index,1);
    // Cadangan yang dijana sebelum pembetulan sejarah tidak lagi boleh dianggap sah.
    if(pending&&pending.sessionId===c.id){pending=null;renderProposal();}
    persist();
    renderHistory();
    notice('Mesej dipadam daripada sejarah sesi ini. Cadangan seterusnya akan menggunakan kronologi yang dikemas kini.');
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
  function replyParts(result){
    const parts=Array.isArray(result&&result.messages)?result.messages.filter(x=>typeof x==='string'&&x.trim()).slice(0,3):[];
    // Jangan guna susunan berasingan jika semakan gaya telah mengubah teks akhir.
    return parts.length>1&&parts.join('\n\n')===String(result.reply||'')?parts:[String(result&&result.reply||'')];
  }
  function renderProposal(){
    const el=$('ksProposal');if(!pending){el.hidden=true;el.innerHTML='';return;}el.hidden=false;
    const r=pending.result,method=r.mode==='panduan'?'Panduan Asas':'Cadangan Disediakan';
    const parts=replyParts(r),multiple=parts.length>1;
    const recordHint=pending.internal?'Ini soalan kerja sendiri. Jangan rekod sebagai mesej keluar jika anda belum benar-benar menghantarnya.':'Ubah ayat di bawah jika berbeza daripada WhatsApp. Hanya mesej yang anda sahkan telah dihantar akan masuk ke sejarah.';
    if(!Array.isArray(pending.actualParts)||pending.actualParts.length!==parts.length){
      pending.actualParts=parts.map(x=>terms(x).slice(0,1500));pending.partStatus=parts.map(()=>null);
    }
    const head=`<div class="ks-reply-heading"><div><span class="ks-label">CADANGAN RESPONS</span><h2>Apa patut saya balas?</h2></div><span class="ks-tag">${esc(method)}</span></div>`;
    const details=`${r.warning?`<p class="ks-inline-note">${esc(r.mode==='panduan'?'Cadangan sementara dipaparkan. Sila semak sebelum dihantar.':'Sila semak cadangan sebelum dihantar.')}</p>`:''}
      <details class="ks-explain"><summary>Kenapa balas begini? Apa langkah seterusnya?</summary><p><b>Sebab:</b> ${esc(terms(r.why||'Respons disesuaikan dengan soalan semasa.'))}</p><p><b>Selepas ini:</b> ${esc(terms(r.next||'Tunggu respons sebenar prospek sebelum meneruskan.'))}</p></details>`;
    if(!multiple){
      el.innerHTML=head+`<div class="ks-reply-text" id="ksReplyText">${linkify(terms(r.reply||''))}</div>
        <div class="ks-action-row"><button class="ks-btn ks-primary" id="ksCopy">Salin Balasan</button><button class="ks-btn ks-minor" id="ksRegenerate">Jana Semula</button><button class="ks-btn ks-minor" id="ksDiscard">Batalkan Cadangan</button></div>
        <div class="ks-actual-box"><label for="ksActualReply">Jika anda sudah membalas, apa mesej sebenar yang dihantar?</label>
        <p class="ks-help">${esc(recordHint)}</p>
        <textarea id="ksActualReply" maxlength="1500" rows="4" aria-label="Mesej sebenar dihantar">${esc(pending.actualReply||pending.actualParts[0])}</textarea>
        <button class="ks-btn ks-outline" id="ksSent">Rekod mesej sebenar</button><p class="ks-help">Hanya rekod jika mesej ini benar-benar dihantar melalui WhatsApp.</p></div>`+details;
      $('ksCopy').addEventListener('click',()=>copyText(terms(r.reply||'')));
      $('ksActualReply').addEventListener('input',e=>{pending.actualReply=e.target.value;pending.actualParts[0]=e.target.value;});
      $('ksSent').addEventListener('click',()=>{
        const actual=$('ksActualReply').value.trim();if(!actual){notice('Tampal atau tulis mesej sebenar yang dihantar dahulu.',true);$('ksActualReply').focus();return;}
        if(!confirmActual(actual))return;
        saveOutgoing(actual);pending=null;$('ksMessage').value='';persist();renderProposal();renderHistory();
        notice('Mesej sebenar telah direkodkan. Balasan seterusnya akan menyambung sesi ini.');$('ksMessage').focus();
      });
    }else{
      const status=pending.partStatus||parts.map(()=>null);
      el.innerHTML=head+`<p class="ks-help">Cadangan dipecahkan supaya mudah dihantar. Hantar dan rekod setiap mesej mengikut turutan. Jika pelanggan membalas sebelum semua mesej dihantar, hanya rekod yang benar-benar dihantar.</p>`+
        parts.map((part,i)=>`<div class="ks-reply-segment" data-part="${i}">
          <div class="ks-part-title">Mesej ${i+1}${status[i]==='sent'?' · Direkod':status[i]==='skipped'?' · Tidak dihantar':''}</div>
          <div class="ks-reply-text">${linkify(terms(part))}</div>
          ${status[i] ? '' : `<div class="ks-action-row"><button type="button" class="ks-btn ks-primary" data-part-copy="${i}">Salin mesej ini</button></div>
            <label for="ksActualPart${i}">Teks sebenar yang dihantar (boleh ubah)</label>
            <textarea class="ks-actual-part" id="ksActualPart${i}" rows="3" maxlength="1500">${esc(pending.actualParts[i])}</textarea>
            <div class="ks-action-row"><button class="ks-btn ks-outline" data-part-record="${i}">Rekod mesej ini</button><button class="ks-btn ks-minor" data-part-skip="${i}">Tidak dihantar</button></div>`}
        </div>`).join('')+
        `<div class="ks-action-row">${!status.some(x=>x==='sent')?'<button class="ks-btn ks-minor" id="ksRegenerate">Jana Semula</button>':''}<button class="ks-btn ks-minor" id="ksDiscard">${status.some(x=>x==='sent')?'Selesaikan tanpa hantar baki':'Batalkan Cadangan'}</button></div>`+details;
      const nextIndex=status.findIndex(x=>!x);
      el.querySelectorAll('[data-part-copy]').forEach(b=>b.addEventListener('click',()=>copyText(terms(parts[Number(b.dataset.partCopy)]))));
      el.querySelectorAll('.ks-actual-part').forEach(area=>area.addEventListener('input',e=>{pending.actualParts[Number(e.target.id.replace('ksActualPart',''))]=e.target.value;}));
      el.querySelectorAll('[data-part-record]').forEach(b=>b.addEventListener('click',()=>{
        const i=Number(b.dataset.partRecord);if(i!==nextIndex){notice('Rekod atau tandakan tidak dihantar pada mesej sebelumnya dahulu supaya turutan tepat.',true);return;}
        const actual=$('ksActualPart'+i).value.trim();if(!actual){notice('Tulis mesej sebenar yang dihantar dahulu.',true);return;}
        if(!confirmActual(actual))return;
        saveOutgoing(actual);pending.partStatus[i]='sent';persist();renderHistory();
        if(pending.partStatus.every(Boolean)){pending=null;$('ksMessage').value='';renderProposal();notice('Semua mesej yang dihantar sudah direkodkan.');$('ksMessage').focus();}
        else{renderProposal();notice('Mesej '+(i+1)+' direkodkan. Teruskan hanya jika mesej berikutnya benar-benar dihantar.');}
      }));
      el.querySelectorAll('[data-part-skip]').forEach(b=>b.addEventListener('click',()=>{
        const i=Number(b.dataset.partSkip);if(i!==nextIndex){notice('Selesaikan mesej sebelumnya dahulu.',true);return;}
        pending.partStatus[i]='skipped';
        if(pending.partStatus.every(Boolean)){pending=null;$('ksMessage').value='';renderProposal();notice('Cadangan selesai. Hanya mesej yang disahkan dihantar direkodkan.');}
        else{renderProposal();notice('Mesej '+(i+1)+' tidak direkodkan kerana tidak dihantar.');}
      }));
    }
    const regen=$('ksRegenerate');
    if(regen)regen.addEventListener('click',()=>regenerateProposal());
    $('ksDiscard').addEventListener('click',()=>{
      if(loading){notice('Cadangan sedang disediakan. Selesaikan proses dahulu.',true);return;}
      const statuses=Array.isArray(pending.partStatus)?pending.partStatus:[];
      const alreadySent=statuses.some(x=>x==='sent');
      const promptText=alreadySent
        ?'Selesaikan cadangan ini tanpa menghantar mesej selebihnya?\n\nMesej yang telah direkod akan KEKAL dalam sejarah.'
        :'Batalkan cadangan yang belum dihantar?\n\nSejarah perbualan tidak akan dipadam dan mesej WhatsApp tidak akan berubah.';
      if(!confirm(promptText))return;
      const incomingRecorded=!!pending.incomingRecorded;
      pending=null;renderProposal();
      notice(alreadySent?'Cadangan selebihnya dibatalkan. Mesej sebenar yang sudah dihantar kekal.':
        incomingRecorded?'Cadangan dibatalkan. Mesej diterima masih berada dalam sejarah.':'Cadangan dibatalkan. Sejarah tidak berubah.');
    });
  }
  function regenerateProposal(){
    if(loading){notice('Cadangan masih sedang disediakan.',true);return;}
    if(!pending)return;
    const statuses=Array.isArray(pending.partStatus)?pending.partStatus:[];
    if(statuses.some(x=>x==='sent')){notice('Ada mesej yang sudah dihantar. Jangan jana semula cadangan lama; sambung daripada mesej sebenar dalam sejarah.',true);return;}
    const editedInput=$('ksMessage').value.trim();
    if(editedInput&&editedInput!==pending.message&&!confirm('Teks input sekarang berbeza. Jana semula untuk mesej asal yang sedang dicadangkan?'))return;
    const originalParts=replyParts(pending.result);
    if(pending.actualParts&&pending.actualParts.some((t,i)=>t!==terms(originalParts[i]||'').slice(0,1500))&&
       !confirm('Anda sudah mengubah teks cadangan. Jana Semula akan menggantikannya. Teruskan?'))return;
    const oldSuggestion=pending.result.reply;
    $('ksMessage').value=pending.message;
    generate({alternativeToAvoid:oldSuggestion});
  }
  function confirmActual(actual){
    if(maybeInjection(actual)&&!confirm('Mesej mengandungi data peribadi. Sila padam butiran sensitif sebelum merekodkan. Teruskan?'))return false;
    if(/\[[A-Z][A-Z0-9 \/-]{2,65}\]/.test(actual)&&!confirm('Mesej masih mengandungi penanda seperti [LINK ...] atau [SYARAT ...]. Adakah itu benar-benar teks yang telah dihantar?'))return false;
    return true;
  }
  function saveOutgoing(actual){
    const c=current();if(!c)return;
    c.history.push({who:'agent',text:actual,recordedAt:Date.now()});
    c.history=c.history.slice(-MAX_SAVED_MESSAGES);
  }
  async function copyText(text){try{await navigator.clipboard.writeText(text);notice('Balasan telah disalin. Semak sebelum dihantar dalam WhatsApp.');}catch(_){const el=document.createElement('textarea');el.value=text;document.body.appendChild(el);el.select();try{document.execCommand('copy');notice('Balasan telah disalin.');}catch(_){notice('Pelayar tidak membenarkan salinan automatik. Sila salin teks secara manual.',true);}el.remove();}}
  function renderSessions(){sessionSelect();$('ksSave').checked=remember;renderHistory();renderProposal();roleRender();}
  function setRole(next){if(next===role)return;if(pending&&!confirm('Cadangan yang belum dihantar akan dibuang apabila menukar peranan. Teruskan?'))return;role=next;pending=null;const c=current();if(c&&c.history.length){const n=blank();n.role=role;sessions.unshift(n);active=n.id;}else if(c)c.role=role;persist();renderSessions();renderExampleList();}
  function setTab(next){tab=next;for(const x of ['reply','examples']){$('ksTab_'+x).classList.toggle('on',x===next);$('ksTab_'+x).setAttribute('aria-selected',x===next?'true':'false');$('ksPanel_'+x).hidden=x!==next;}}
  function newSession(){if(pending&&!confirm('Cadangan belum disahkan hantar. Mulakan sesi baharu?'))return;const c=blank();sessions.unshift(c);sessions=sessions.slice(0,12);active=c.id;pending=null;$('ksMessage').value='';persist();renderSessions();notice('Sesi baharu dibuat untuk prospek yang berbeza.');}
  function rename(){const c=current();if(!c)return;const newName=prompt('Nama ringkas sesi (elakkan nama penuh/telefon pelanggan):',c.name);if(newName==null)return;c.name=String(newName).trim().slice(0,60)||c.name;persist();sessionSelect();}
  function removeSession(){if(!confirm('Padam sesi ini daripada Kick-Start pada peranti ini?'))return;sessions=sessions.filter(s=>s.id!==active);if(!sessions.length)sessions=[blank()];active=sessions[0].id;pending=null;$('ksMessage').value='';persist();renderSessions();notice('Sesi dipadam.');}
  function isWorkQuestion(raw){
    const m=String(raw||'').trim().toLowerCase();
    // Sengaja ketat: jangan tersalah klasifikasi mesej pelanggan biasa sebagai soalan dalaman.
    return /^(?:(?:agent|ejen|customer|pelanggan|prospek|team|pasukan)\s+saya\b|(?:saya|aku)\s+(?:nak\s+(?:guide|bimbing|latih)\s+(?:agent|ejen)|tak\s+tahu\s+(?:nak\s+balas|nak\s+guide|nak\s+reply)|patut\s+balas|perlu\s+balas)|(?:macam mana|bagaimana|apa)\s+(?:saya\s+(?:patut|perlu|kena|boleh)\s+(?:balas|bimbing|guide|reply)|nak\s+saya\s+balas|perlu\s+saya\s+buat)\b|tolong\s+(?:guide|ajar|bantu)\s+saya\b)/i.test(m);
  }
  function maybeInjection(raw){return /password|kata laluan|OTP|no\.?(?: kad| ic| kp)|mykad|[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}|\b(?:\+?60|0)1\d[\s-]?(?:\d[\s-]?){7,9}\b|\b\d{6}-?\d{2}-?\d{4}\b/i.test(raw);}
  async function generate(options={}){if(loading)return;const c=current();const text=$('ksMessage').value.trim();if(text.length<1){notice('Tampal mesej atau soalan kerja terlebih dahulu.',true);return;}if(text.length>2800){notice('Mesej terlalu panjang. Had maksimum ialah 2,800 aksara.',true);return;}
    if(maybeInjection(text)){
      if(!confirm('Mesej mungkin mengandungi data peribadi atau sensitif. Pastikan maklumat tersebut dibuang sebelum diproses. Teruskan?'))return;
    }
    // Jangan membuang cadangan lama secara senyap jika pengguna sudah membalas di WhatsApp
    // tetapi terlupa merekod teks sebenar. Kronologi lebih penting daripada kemudahan palsu.
    if(pending&&pending.sessionId===c.id&&!pending.internal&&pending.message!==text){
      const proceed=confirm('Balasan sebelumnya belum direkodkan. Jika anda SUDAH menghantarnya dalam WhatsApp, tekan Batal dan rekod mesej sebenar dahulu. Jika belum menghantar apa-apa, tekan OK untuk meneruskan.');
      if(!proceed)return;
    }
    const startedSession=c.id,startedRole=role,kind=isWorkQuestion(text)?'internal':'message';
    // Menjana semula cadangan untuk mesej terakhir tidak menggandakan mesej masuk.
    const tail=c.history[c.history.length-1];
    const sameIncoming=kind==='message'&&!!tail&&tail.who==='prospect'&&tail.text===text;
    const originalHistory=JSON.stringify(c.history);
    const context=contextFor(sameIncoming?c.history.slice(0,-1):c.history);
    loading=true;$('ksGenerate').disabled=true;$('ksGenerate').textContent='Sedang menyediakan…';showProgress('Membaca kronologi sesi dan menyediakan balasan…');notice('');
    try{
      const r=await window.KS_API.call('apiKSReply',[window.KS_guardSession,{
        role:startedRole,business:'Singer',inputKind:kind,message:text,history:context.history,
        historyTotal:context.total,historyOmitted:context.omitted,
        alternativeToAvoid:typeof options.alternativeToAvoid==='string'?options.alternativeToAvoid.slice(0,1100):''
      }]);
      if(!r||!r.reply)throw Error('Respons kosong.');
      // Elakkan balasan daripada satu sesi masuk ke sesi lain apabila pengguna bertukar sesi ketika proses berjalan.
      if(active!==startedSession||role!==startedRole||JSON.stringify(c.history)!==originalHistory){
        notice('Sesi atau sejarah telah berubah semasa cadangan disediakan. Semak sesi dan cuba sekali lagi.',true);return;
      }
      if(kind==='message'&&!sameIncoming){
        // Simpan mesej diterima SEBAIK sahaja cadangan berjaya, tanpa menunggu mesej keluar.
        c.history.push({who:'prospect',text,recordedAt:Date.now()});
        c.history=c.history.slice(-MAX_SAVED_MESSAGES);
        persist();renderHistory();
      }
      pending={message:text,sessionId:startedSession,incomingRecorded:kind==='message',result:r,
        actualReply:kind==='internal'?'':terms(r.reply||'').slice(0,1500),actualParts:null,partStatus:null,internal:kind==='internal'};
      renderProposal();showProgress('');$('ksProposal').scrollIntoView({behavior:'smooth',block:'start'});
    }catch(err){showProgress('');const msg=String(err&&err.message||'');if(/^RG Access Guard:/i.test(msg)){notice('Sesi anda memerlukan pengesahan semula.',true);if(typeof window.KS_accessDenied==='function')window.KS_accessDenied(msg);}else notice('Cadangan belum dapat disediakan. Cuba sekali lagi atau hubungi pentadbir jika masalah berulang.',true);}
    finally{showProgress('');loading=false;$('ksGenerate').disabled=false;$('ksGenerate').textContent='Cadangkan Balasan';}
  }
  // Setiap tahap dipaparkan dalam bahasa Melayu sahaja, sebagai penerangan praktikal.
  const PHASES={
    approach:['Pendekatan','Memulakan perbualan dengan sopan.'],
    rapport:['Membina hubungan','Mewujudkan keselesaan dan kepercayaan.'],
    discovery:['Mengenal pasti keperluan','Memahami masalah, tujuan dan kemampuan.'],
    presentation:['Penerangan produk','Mengaitkan penyelesaian dengan keperluan.'],
    objection:['Menjawab bantahan','Memahami keraguan tanpa memaksa.'],
    closing:['Mendapatkan persetujuan','Mengesahkan keputusan dan kefahaman.'],
    registration:['Pendaftaran dan proses','Mengikuti saluran rasmi yang relevan.'],
    onboarding:['Bimbingan awal','Membantu Agent memulakan tindakan.'],
    coaching:['Bimbingan berterusan','Menyesuaikan bantuan dengan keadaan Agent.'],
    followup:['Susulan','Menyambung perbualan pada masa yang sesuai.'],
    aftersales:['Selepas jualan','Memastikan urusan dan sokongan diteruskan.']
  };
  function exampleHTML(value){return esc(terms(value)).replace(/\[([A-Z][A-Z0-9 ]{2,40})\]/g,(_,name)=>`<span class="ks-placeholder">[${name}]</span>`).replace(/\n/g,'<br>');}
  function phaseBadge(stage){const p=PHASES[stage]||PHASES.approach;return `<span class="ks-phase-pill ks-stage-${esc(stage)}" title="${esc(p[1])}">${esc(p[0])}</span>`;}
  function storyTurnHTML(t,i,labelMain,labelOther,copyAttr){
    const phase=PHASES[t.stage]?t.stage:'approach';
    if(t.who==='action')return `<div class="ks-story-action ks-phase-border ks-stage-${esc(phase)}">${phaseBadge(phase)}<strong>Perkembangan situasi</strong><p>${exampleHTML(t.text)}</p></div>`;
    const mine=t.who==='agent';
    return `<div class="ks-story-row ks-phase-border ks-stage-${esc(phase)} ${mine?'own':''}"><div class="ks-story-meta"><span>${mine?esc(labelMain):esc(labelOther)}</span>${phaseBadge(phase)}</div><div class="ks-story-bubble">${exampleHTML(t.text)}</div>${mine?`<button type="button" class="ks-inline-copy" ${copyAttr}="${i}">Salin mesej</button>`:''}${t.note?`<details class="ks-story-why"><summary>Mengapa ayat ini?</summary><p>${esc(terms(t.note))}</p></details>`:''}</div>`;
  }
  function renderExampleList(){
    const root=$('ksExampleList'),view=$('ksExampleContent');
    const example=sourceExamples.find(e=>e.role===role);
    const branches=sourceBranches.filter(e=>e.role===role);
    if(!example){root.replaceChildren();view.innerHTML='<p>Contoh belum tersedia bagi peranan ini.</p>';return;}
    root.replaceChildren();
    const used=[...new Set(example.turns.map(t=>t.stage).filter(s=>PHASES[s]))];
    const guide=`<details class="ks-label-guide"><summary>Fahami penanda peringkat</summary><div class="ks-stage-legend">${used.map(stage=>`<span class="ks-legend-item">${phaseBadge(stage)}</span>`).join('')}</div><p>Peringkat boleh berulang apabila pelanggan atau Agent mengemukakan soalan baharu. Warna hanyalah bantuan membaca, bukan susunan wajib.</p></details>`;
    const labelMain=role==='BL'?'Leader':'Agent';
    const labelOther=role==='BL'?'Calon / Agent':'Pelanggan';
    const alt=branches.length?`<details class="ks-alternatives"><summary><span>Bagaimana jika jawapannya berbeza?</span><small>${branches.length} situasi alternatif · Buka apabila diperlukan</small></summary><p class="ks-alt-intro">Ini laluan alternatif, bukan sambungan kronologi utama. Pilih hanya keadaan yang benar-benar berlaku.</p><div class="ks-alt-list">${branches.map((b,j)=>`<details class="ks-alt-item"><summary>${esc(terms(b.title))}</summary><p class="ks-alt-subtitle">${esc(terms(b.subtitle))}</p><div class="ks-story ks-alt-story">${b.turns.map((t,k)=>storyTurnHTML(t,k,labelMain,labelOther,`data-branch-${j}-copy`)).join('')}</div></details>`).join('')}</div></details>`:'';
    view.innerHTML=`<div class="ks-example-head"><h2>${esc(terms(example.title))}</h2><p>${esc(terms(example.subtitle))}</p></div>
      ${guide}
      ${example.statusNote?`<p class="ks-example-status">${esc(terms(example.statusNote))}</p>`:''}
      <div class="ks-story">${example.turns.map((t,i)=>storyTurnHTML(t,i,labelMain,labelOther,'data-example-copy')).join('')}</div>
      ${alt}
      <div class="ks-example-finish"><p><strong>Pengajaran utama:</strong> ${esc(terms(example.outcome))}</p><p>Contoh perbualan ini bukan SOP rasmi. Isi penanda seperti [LINK CATALOGUE], [GAMBAR] dan [VIDEO] sendiri dalam WhatsApp selepas menyalin teks.</p><button type="button" class="ks-btn ks-outline" id="ksTryExample">Cuba situasi ini di Balas Sekarang</button></div>`;
    view.querySelectorAll('[data-example-copy]').forEach(b=>b.addEventListener('click',()=>{
      const item=example.turns[Number(b.dataset.exampleCopy)];if(item)copyText(terms(item.text));
    }));
    branches.forEach((branch,j)=>view.querySelectorAll(`[data-branch-${j}-copy]`).forEach(b=>b.addEventListener('click',()=>{
      const item=branch.turns[Number(b.getAttribute(`data-branch-${j}-copy`))];if(item)copyText(terms(item.text));
    })));
    $('ksTryExample').addEventListener('click',()=>{
      if(pending&&!confirm('Cadangan yang belum direkodkan akan dibuang jika menggantikan mesej semasa. Teruskan?'))return;
      const first=example.turns.find(t=>t.who==='prospect');if(!first)return;
      pending=null;renderProposal();$('ksMessage').value=first.text;setTab('reply');
      $('ksMessage').focus();$('ksMessage').scrollIntoView({behavior:'smooth',block:'center'});
      notice('Mesej contoh telah dimasukkan. Sesuaikan dengan situasi sebenar sebelum mendapatkan respons.');
    });
  }
  function wire(){
    $('ksBA').addEventListener('click',()=>setRole('BA'));$('ksBL').addEventListener('click',()=>setRole('BL'));
    $('ksTab_reply').addEventListener('click',()=>setTab('reply'));$('ksTab_examples').addEventListener('click',()=>setTab('examples'));
    $('ksGenerate').addEventListener('click',generate);$('ksNew').addEventListener('click',newSession);$('ksRename').addEventListener('click',rename);$('ksDelete').addEventListener('click',removeSession);
    $('ksSession').addEventListener('change',e=>{active=e.target.value;pending=null;role=current().role;persist();renderSessions();renderExampleList();notice('Sesi prospek telah ditukar.');});
    $('ksSave').addEventListener('change',e=>{remember=!!e.target.checked;persist();notice(remember?'Sejarah disimpan dalam pelayar peranti ini dan tidak disegerakkan antara peranti.':'Simpanan peranti telah dimatikan; salinan yang disimpan dalam pelayar dipadam.');});
    $('ksMessage').addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key==='Enter'){e.preventDefault();generate();}});
    $('ksPrivacy').addEventListener('click',()=>{$('ksPrivacyPanel').hidden=!$('ksPrivacyPanel').hidden;});
    document.querySelectorAll('[data-sample]').forEach(b=>b.addEventListener('click',()=>{$('ksMessage').value=b.dataset.sample;$('ksMessage').focus();setTab('reply');}));
  }
  let started=false;
  window.KS_boot=async prefetched=>{
    if(started)return;started=true;storeKey=sessionKey();hydrate();if(!sessions.length){const c=blank();sessions=[c];active=c.id;}
    wire();renderSessions();renderExampleList();setTab('reply');
    $('ksAppRoot').classList.remove('ks-loading');
    // Rujukan teknikal diproses di backend mengikut pertanyaan.
  };
})();
