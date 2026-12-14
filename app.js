(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const tracks = {
    wrestling:{title:'Wrestling practice',name:'Competition Prep',rows:[['Warm-up + movement',15],['Technique: single-leg chain',25],['Live goes: score first',30],['Cool down + review',20]]},
    lifting:{title:'Lifting & conditioning',name:'Strength Cycle',rows:[['Dynamic warm-up',10],['Lower-body strength',30],['Power + med ball',20],['Mobility / recovery',15]]},
    mental:{title:'Mind & focus session',name:'Competition Mindset',rows:[['Breathing reset',5],['Visualization: first score',10],['Decision game',20],['Journal + cue words',10]]}
  };
  const today = () => {const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;};
  const read = (key,fallback) => {try{return JSON.parse(localStorage.getItem(key)) ?? fallback;}catch{return fallback;}};
  const clone = x => JSON.parse(JSON.stringify(x));
  const fitKeyboard=()=>{if(window.visualViewport)document.body.classList.toggle('keyboard-open',window.visualViewport.height<window.screen.height*.68);};window.visualViewport?.addEventListener('resize',fitKeyboard);fitKeyboard();
  let toastTimer;
  const toast = msg => {clearTimeout(toastTimer);$('toast').textContent=msg;$('toast').classList.add('show');toastTimer=setTimeout(()=>$('toast').classList.remove('show'),4500);};
  const persist = (key,value) => {try{localStorage.setItem(key,JSON.stringify(value));window.dispatchEvent(new Event('tp-data-changed'));return true;}catch{toast('Could not save in this browser. Download the PDF to keep your plan.');return false;}};
  const fresh = track => ({track,name:tracks[track].name,date:today(),minutes:90,warmupMinutes:15,rows:clone(tracks[track].rows).map(r=>[...r,''])});
  const normalize = p => {const t=tracks[p?.track]?p.track:'wrestling';return PlannerSections.normalize({...fresh(t),...p,track:t,date:p?.date||today(),rows:Array.isArray(p?.rows)?p.rows:fresh(t).rows});};
  // Start each visit with today's local date while preserving the rest of the saved draft.
  let state=normalize({...read('tp_draft',fresh('wrestling')),date:today()});
  let drafts=read('tp_tracks',{});
  if(drafts[state.track]&&typeof drafts[state.track]==='object')drafts[state.track]={...drafts[state.track],date:today()};
  let settings={club:'Young Guns Nashville',coach:'',season:'',footer:'',color:'#982b2e',textColor:'#1a1a1a',pageSize:'letter',visualSize:'standard',categoryColors:{},logo:window.YOUNG_GUNS_LOGO,...read('tp_branding',{})};
  if(settings.brandVersion!=='young-guns-nashville-2'){
    const categoryColors={...settings.categoryColors};
    for(const key of Object.keys(categoryColors))if(categoryColors[key]==='#0d6b4a'||categoryColors[key]==='#16845c')categoryColors[key]='#982b2e';
    settings={...settings,club:'Young Guns Nashville',logo:settings.logo||window.YOUNG_GUNS_LOGO,categoryColors,brandVersion:'young-guns-nashville-2'};
    if(settings.color==='#0d6b4a'||settings.color==='#16845c')settings.color='#982b2e';
    if(settings.textColor==='#25352e')settings.textColor='#1a1a1a';
    persist('tp_branding',settings);
  }
  let pendingLogo='';
  const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
  function render(){
    $('trackTitle').textContent=tracks[state.track].title;
    document.querySelectorAll('.track').forEach(b=>b.classList.toggle('active',b.dataset.track===state.track));
    syncTotalMinutes();$('planName').value=state.name;$('planDate').value=state.date;
    sections.rememberAll();
    sections.renderRows();updateProgress();renderTemplates();renderBrand();
  }
  function renderBrand(){ $('brandClub').textContent=settings.club||'Training Planner';$('brandLogo').hidden=!settings.logo;if(settings.logo)$('brandLogo').src=settings.logo;document.body.dataset.visualSize=settings.visualSize||'standard';document.documentElement.style.setProperty('--document-color',settings.color||'#982b2e');document.documentElement.style.setProperty('--document-text-color',settings.textColor||'#1a1a1a'); }
  function syncTotalMinutes(){const warmup=Math.max(0,Number(state.warmupMinutes)||0);state.minutes=state.rows.reduce((n,r)=>n+(r[3]==='Warm-up'?0:Math.max(0,Number(r[1])||0)),warmup);$('totalMinutes').value=state.minutes;}
  const incompleteActivities=()=>state.rows.filter(r=>!String(r[0]||'').trim()||(r[3]!=='Warm-up'&&!(Number(r[1])>0))).length;
  function updateProgress(){sections.updateSummary();const used=state.rows.reduce((n,r)=>n+(r[3]==='Warm-up'?0:Number(r[1])||0),0)+Math.max(0,Number(state.warmupMinutes)||0);$('timeLabel').textContent=`${used} / ${state.minutes} min`;$('timeBar').style.width=`${state.minutes?Math.min(100,used/state.minutes*100):0}%`;$('mobileTimeSummary').textContent=`${used} min`;
    const incomplete=incompleteActivities(),warnings=$('planWarnings');warnings.textContent=incomplete?`${incomplete} ${incomplete===1?'activity needs':'activities need'} a name and a positive time before you finalize the plan.`:state.rows.length?`${state.rows.length} activities · ${used} min · ready to share.`:'Add an activity to start your plan.';warnings.classList.toggle('needs-attention',incomplete>0);
  }
  function collect(){state.name=$('planName').value.trim()||'Daily Training';state.date=$('planDate').value||today();state.minutes=Math.max(0,Number($('totalMinutes').value)||0);return clone(state);}
  function cache(){syncTotalMinutes();collect();drafts[state.track]=clone(state);const savedTracks=persist('tp_tracks',drafts),savedDraft=persist('tp_draft',state),savedAt=new Intl.DateTimeFormat(undefined,{hour:'numeric',minute:'2-digit'}).format(new Date());$('savedState').textContent=savedTracks&&savedDraft?`Draft saved at ${savedAt} · this device`:'Draft save failed';}
  function save(){syncTotalMinutes();collect();const list=read('tp_templates',[]);const next=[clone(state),...list.filter(x=>!(x.name===state.name&&x.track===state.track&&x.date===state.date))].slice(0,100);if(persist('tp_templates',next)){cache();$('savedState').textContent='Plan saved · this device';renderTemplates();toast('Plan saved on this device');}}
  function renderTemplates(){const list=read('tp_templates',[]),html=list.length?list.map((p,i)=>`<div class="template"><span>${escapeHtml(p.name)}<small>${escapeHtml(p.date||'')} · ${escapeHtml(p.track||'wrestling')}</small></span><div class="template-actions"><button type="button" data-load="${i}">Open</button><button type="button" data-duplicate="${i}">Duplicate</button></div></div>`).join(''):'<p>Save a plan to make it available here.</p>';$('templates').innerHTML=html;$('loadPlans').innerHTML=html;}
  $('rows').addEventListener('input',e=>{if(e.target.dataset.i===undefined)return;const k=Number(e.target.dataset.k);state.rows[Number(e.target.dataset.i)][k]=k===1?Math.max(0,Number(e.target.value)||0):e.target.value;cache();updateProgress();});
  $('rows').addEventListener('change',e=>{if(e.target.dataset.i===undefined)return;const row=state.rows[Number(e.target.dataset.i)];if(!row)return;sections.remember(row);cache();updateProgress();});
  $('rows').addEventListener('click',e=>{if(e.target.dataset.remove!==undefined){state.rows.splice(Number(e.target.dataset.remove),1);cache();render();}});
  document.querySelectorAll('.track').forEach(b=>b.onclick=()=>{cache();state=normalize(drafts[b.dataset.track]||fresh(b.dataset.track));render();cache();});
  // Section controls are bound by PlannerSections.
  $('saveBtn').onclick=save;
  $('newBtn').onclick=()=>{sections.rememberAll();cache();state=normalize({...fresh(state.track),rows:[]});state.name='New training session';render();cache();};
  $('loadPlanBtn').onclick=()=>{renderTemplates();$('loadPlanDialog').showModal();};
  $('closeLoadPlanDialog').onclick=()=>$('loadPlanDialog').close();
  const handleSavedPlanAction=e=>{const open=e.target.closest('[data-load]'),duplicate=e.target.closest('[data-duplicate]');if(open){cache();state=normalize(read('tp_templates',[])[Number(open.dataset.load)]);render();cache();$('loadPlanDialog').close();toast('Plan opened');}else if(duplicate){const source=read('tp_templates',[])[Number(duplicate.dataset.duplicate)];if(!source)return;state=normalize({...clone(source),name:`${source.name||'Training plan'} (Copy)`,date:today()});render();cache();$('loadPlanDialog').close();toast('Copy created. Save plan to add it to your saved plans.');}};
  $('templates').onclick=handleSavedPlanAction;$('loadPlans').onclick=handleSavedPlanAction;
  ['planName','planDate'].forEach(id=>$(id).addEventListener('input',()=>{cache();updateProgress();}));
  $('mobileAddSection').onclick=()=>$('openLibrary').click();$('mobileSavePlan').onclick=()=>$('saveBtn').click();$('mobileSavePdf').onclick=()=>$('pdfBtn').click();
  function logoPreview(){ $('logoPreview').hidden=!pendingLogo;if(pendingLogo)$('logoPreview').src=pendingLogo; }
  $('customizeBtn').onclick=()=>{for(const key of ['club','coach','season','footer','color'])$('custom-'+key).value=settings[key];pendingLogo=settings.logo;$('logoFile').value='';logoPreview();$('customDialog').showModal();};
  $('cancelCustom').onclick=()=>$('customDialog').close();
  $('removeLogo').onclick=()=>{pendingLogo='';$('logoFile').value='';logoPreview();};
  let logoJob=0;
  $('logoFile').onchange=async()=>{
    const file=$('logoFile').files[0];if(!file)return;
    const job=++logoJob;
    if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>10*1024*1024){toast('Choose a PNG, JPG, or WebP file up to 10 MB.');return;}
    $('saveCustom').disabled=true;
    const url=URL.createObjectURL(file);
    try{const img=new Image();img.src=url;await img.decode();const scale=Math.min(1,640/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));c.getContext('2d').drawImage(img,0,0,c.width,c.height);if(job===logoJob){pendingLogo=c.toDataURL('image/png');logoPreview();}}
    catch{toast('Could not open that image. Try a PNG or JPG.');}
    finally{URL.revokeObjectURL(url);$('saveCustom').disabled=false;}
  };
  $('customForm').onsubmit=e=>{e.preventDefault();const next={...settings,logo:pendingLogo};for(const key of ['club','coach','season','footer','color'])next[key]=$('custom-'+key).value.trim();if(persist('tp_branding',next)){settings=next;renderBrand();$('customDialog').close();toast('Customization saved');}};
  let templateDraft=null;
  function openTemplateEditor(){
    templateDraft={categories:[...state.categories],categoryColors:{...(settings.categoryColors||{})},color:settings.color||'#982b2e',textColor:settings.textColor||'#1a1a1a',pageSize:settings.pageSize||'letter',visualSize:settings.visualSize||'standard'};
    $('template-document-color').value=templateDraft.color;$('template-text-color').value=templateDraft.textColor;$('template-page-size').value=templateDraft.pageSize;$('template-visual-size').value=templateDraft.visualSize;
    renderTemplateEditor();
    $('templateDialog').showModal();
  }
  function renderTemplateEditor(){
    $('templateCategories').innerHTML=templateDraft.categories.map((category,i)=>`<div class="template-category" draggable="true" data-category-index="${i}" title="Drag to reorder"><span class="drag-handle" aria-hidden="true">⋮⋮</span><span>${escapeHtml(category)}</span><input type="color" value="${templateDraft.categoryColors[category]||templateDraft.color}" data-category-color aria-label="Color for ${escapeHtml(category)}"></div>`).join('');
  }
  $('editTemplateBtn').onclick=openTemplateEditor;
  $('cancelTemplate').onclick=()=>$('templateDialog').close();
  let draggedCategoryIndex=null;
  $('templateCategories').addEventListener('dragstart',e=>{const row=e.target.closest('.template-category');if(!row)return;draggedCategoryIndex=Number(row.dataset.categoryIndex);row.classList.add('dragging');e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',String(draggedCategoryIndex));});
  $('templateCategories').addEventListener('dragover',e=>{const row=e.target.closest('.template-category');if(!row||draggedCategoryIndex===null)return;e.preventDefault();document.querySelectorAll('.template-category').forEach(x=>x.classList.remove('drag-over'));row.classList.add('drag-over');e.dataTransfer.dropEffect='move';});
  $('templateCategories').addEventListener('drop',e=>{const row=e.target.closest('.template-category');if(!row||draggedCategoryIndex===null)return;e.preventDefault();const targetIndex=Number(row.dataset.categoryIndex);if(targetIndex!==draggedCategoryIndex){const moved=templateDraft.categories.splice(draggedCategoryIndex,1)[0];templateDraft.categories.splice(targetIndex,0,moved);}draggedCategoryIndex=null;renderTemplateEditor();});
  $('templateCategories').addEventListener('dragend',()=>{draggedCategoryIndex=null;document.querySelectorAll('.template-category').forEach(x=>x.classList.remove('dragging','drag-over'));});
  $('templateCategories').oninput=e=>{if(e.target.dataset.categoryColor!==undefined){const row=e.target.closest('[data-category-index]');templateDraft.categoryColors[templateDraft.categories[Number(row.dataset.categoryIndex)]]=e.target.value;}};
  $('templateForm').onsubmit=e=>{e.preventDefault();templateDraft.color=$('template-document-color').value;templateDraft.textColor=$('template-text-color').value;templateDraft.pageSize=$('template-page-size').value;templateDraft.visualSize=$('template-visual-size').value;state.categories=templateDraft.categories;settings={...settings,...templateDraft};if(persist('tp_branding',settings)){cache();render();$('templateDialog').close();toast('Template settings saved');}};
  let prepared=null,previewUrl=null;
  $('drivePlanBtn').onclick=async()=>{
    collect();cache();const incomplete=incompleteActivities();
    if(incomplete&&!confirm(`${incomplete} ${incomplete===1?'activity is':'activities are'} missing a name or positive time. Continue anyway?`))return;
    $('driveStatus').textContent='Preparing training plan…';$('driveSaveBtn').disabled=true;$('driveDialog').showModal();
    try{prepared=await window.PlannerPDF.build(clone(state),clone(settings),tracks[state.track].title);$('driveStatus').textContent='Choose the group folder, then tap Save.';$('driveSaveBtn').disabled=false;}
    catch(error){$('driveStatus').textContent='Could not prepare this plan. Please try again.';console.error(error);}
  };
  $('closeDriveDialog').onclick=()=>$('driveDialog').close();
  $('driveSaveBtn').onclick=async()=>{
    if(!prepared)return;const group=$('driveGroup').value;
    $('driveSaveBtn').disabled=true;$('driveStatus').textContent='Saving…';
    try{const result=await window.PlannerDrive.savePlanPdf(prepared,group);$('driveStatus').textContent='Saved to Google Drive.';if(result?.url){const link=document.createElement('a');link.href=result.url;link.target='_blank';link.rel='noopener';link.textContent='Open saved plan';$('driveStatus').append(document.createElement('br'),link);}}
    catch(error){$('driveStatus').textContent=error.message||'Could not save to Google Drive.';}
    finally{$('driveSaveBtn').disabled=false;}
  };
  $('pdfBtn').onclick=() => openPdf(false);
  $('shareBtn').onclick=() => openPdf(true);
  async function openPdf(sharing){
    collect();cache();const incomplete=incompleteActivities();if(incomplete&&!confirm(`${incomplete} ${incomplete===1?'activity is':'activities are'} missing a name or positive time. Continue and create the PDF anyway?`))return;$('pdfDialog').showModal();$('pdfStatus').textContent='Preparing PDF…';$('downloadPdf').disabled=true;$('nativeShare').disabled=true;$('pdfPreviewWrap').hidden=true;$('pdfPreviewLink').hidden=true;$('pdfPreviewFrame').src='about:blank';prepared=null;if(previewUrl){URL.revokeObjectURL(previewUrl);previewUrl=null;}
    try{prepared=await window.PlannerPDF.build(clone(state),clone(settings),tracks[state.track].title);previewUrl=URL.createObjectURL(prepared);$('pdfPreviewLink').href=previewUrl;$('pdfPreviewFrame').src=`${previewUrl}#toolbar=1&navpanes=0&scrollbar=1&view=FitH`;$('pdfPreviewWrap').hidden=false;$('pdfPreviewLink').hidden=false;$('pdfStatus').textContent=`${prepared.name} — Preview the pages below before saving. Logo, date, activities, and footer included.`;$('downloadPdf').disabled=false;$('nativeShare').disabled=false;if(sharing)$('nativeShare').focus();}
    catch(err){prepared=null;$('pdfPreviewFrame').src='about:blank';$('pdfPreviewWrap').hidden=true;$('pdfPreviewLink').hidden=true;$('pdfStatus').textContent='Could not generate the PDF. Reload the page and try again.';console.error(err);}
  }
  $('closePdf').onclick=()=>$('pdfDialog').close();
  function download(){if(!prepared)return;const a=document.createElement('a');a.href=previewUrl;a.download=prepared.name;document.body.append(a);a.click();a.remove();}
  $('downloadPdf').onclick=download;
  $('nativeShare').onclick=async()=>{
    if(!prepared)return;
    if(navigator.share&&navigator.canShare?.({files:[prepared]})){
      try{await navigator.share({files:[prepared],title:state.name});$('pdfStatus').textContent='PDF sent to the selected app.';}
      catch(e){if(e.name==='AbortError')return;$('pdfStatus').textContent='Your device could not share it. Use Download PDF.';}
    }else{download();$('pdfStatus').textContent='This browser cannot share files directly. Attach the downloaded PDF in your app.';}
  };
  const backupKeys=['tp_draft','tp_tracks','tp_templates','tp_branding','tp_exercise_library_v1','tp_warmup_templates'];
  const objectValue=value=>value&&typeof value==='object'&&!Array.isArray(value);
  function readBackupData(data){
    const primitive=value=>value===null||['string','number'].includes(typeof value);
    const validRow=row=>Array.isArray(row)&&row.length>=3&&row.every(primitive);
    const validPlan=plan=>objectValue(plan)&&Array.isArray(plan.rows)&&plan.rows.every(validRow)&&(!plan.categories||Array.isArray(plan.categories)&&plan.categories.every(category=>typeof category==='string'))&&(!plan.name||typeof plan.name==='string')&&(!plan.date||typeof plan.date==='string');
    const validLibraryItem=item=>objectValue(item)&&typeof item.name==='string'&&typeof item.category==='string'&&typeof item.track==='string'&&(item.minutes===undefined||Number.isFinite(Number(item.minutes)))&&(item.notes===undefined||typeof item.notes==='string');
    const validWarmupTemplate=item=>objectValue(item)&&typeof item.name==='string'&&Array.isArray(item.rows)&&item.rows.every(validRow);
    if(!objectValue(data)||!validPlan(data.tp_draft)||!objectValue(data.tp_tracks)||!Object.values(data.tp_tracks).every(validPlan)||!objectValue(data.tp_branding)||!Array.isArray(data.tp_templates)||!data.tp_templates.every(validPlan)||!Array.isArray(data.tp_exercise_library_v1)||!data.tp_exercise_library_v1.every(validLibraryItem)||!Array.isArray(data.tp_warmup_templates)||!data.tp_warmup_templates.every(validWarmupTemplate))throw new Error('Backup is missing planner data or contains invalid plan rows.');
    if(Object.keys(data).some(key=>!backupKeys.includes(key)))throw new Error('The backup contains unsupported data.');
    const raw={};for(const key of backupKeys){if(data[key]!==undefined)raw[key]=JSON.stringify(data[key]);}return raw;
  }
  $('backupBtn').onclick=()=>{$('backupStatus').textContent='';$('backupDialog').showModal();};$('closeBackup').onclick=()=>$('backupDialog').close();
  $('exportBackup').onclick=()=>{
    try{const defaults={tp_tracks:{},tp_templates:[],tp_exercise_library_v1:[],tp_warmup_templates:[]},data={};for(const key of backupKeys){const raw=localStorage.getItem(key);data[key]=raw===null?(defaults[key]??null):JSON.parse(raw);}const payload={format:'training-planner-backup',version:1,createdAt:new Date().toISOString(),data};
      const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=`training-planner-backup-${today()}.json`;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);$('backupStatus').textContent='Backup downloaded. Keep it in a safe place; it includes your saved plans and settings.';
    }catch(error){$('backupStatus').textContent='Could not create the backup. Check browser storage and try again.';console.error(error);}
  };
  $('importBackup').onchange=async event=>{
    const file=event.target.files?.[0];event.target.value='';if(!file)return;
    try{if(file.size>20*1024*1024)throw new Error('Backup must be 20 MB or smaller.');const payload=JSON.parse(await file.text());if(payload.format!=='training-planner-backup'||payload.version!==1)throw new Error('Unsupported backup format or version.');const values=readBackupData(payload.data);
      if(!confirm('Restore this backup? It will replace this browser’s current planner data. Download a backup first if you need to keep it.'))return;
      await window.PlannerSync?.backupLocal('before-file-restore');window.PlannerSync?.pause();localStorage.removeItem('tp_cloud_link_v1');
      const previous=Object.fromEntries(backupKeys.map(key=>[key,localStorage.getItem(key)]));
      try{backupKeys.forEach(key=>localStorage.removeItem(key));for(const [key,value]of Object.entries(values))localStorage.setItem(key,value);}
      catch(error){for(const [key,value]of Object.entries(previous)){if(value===null)localStorage.removeItem(key);else localStorage.setItem(key,value);}throw error;}
      $('backupStatus').textContent='Backup restored. Reloading planner…';setTimeout(()=>location.reload(),400);
    }catch(error){$('backupStatus').textContent=error.message||'Could not restore this backup. Your current data was not changed.';}
  };
  const sections=PlannerSections.attach({getState:()=>state,cache,render,toast,read,persist,savePlan:save,getSettings:()=>settings,updateProgress});
  window.TP={save,tracks,validateBackup:readBackupData,isBuiltInExercise:sections.isBuiltInExercise};sections.rememberAll();render();cache();
})();
