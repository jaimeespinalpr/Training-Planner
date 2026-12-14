import {initializeApp} from './vendor/firebase.js';
import {getAuth,GoogleAuthProvider,signInWithPopup,onAuthStateChanged,signOut,connectAuthEmulator} from './vendor/firebase.js';
import {getFirestore,connectFirestoreEmulator,collection,doc,getDocsFromServer,writeBatch,serverTimestamp} from './vendor/firebase.js';
import {KEYS,readLocal,canonical,digest,replaceLocal} from './sync-core.mjs';
import {backupLocal,listBackups,download} from './sync-backups.mjs';
import {cloudStore} from './firebase-store.mjs';
const $=id=>document.getElementById(id),META='tp_cloud_link_v1';
let user=null,store=null,db=null,busy=false,head=null,base=null,timer,epoch=0,sharedBusy=false,sharedQueued=false,sharedSyncTimer=null,retryDelay=5000;
const status=text=>{const el=$('syncStatus');if(el)el.textContent=text;};
const local=()=>{const data=readLocal(localStorage);TP.validateBackup(data);return data;};
const SHARED_EXERCISES_PATH=['shared_app','training_planner_exercises','items'];
const exerciseTracks=new Set(['wrestling','lifting','mental']);
function sharedLibraryStatus(message){
 const el=$('sharedLibraryStatus');if(el)el.textContent=message;
}
function readExerciseList(key){
 try{const value=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(value)?value:[];}catch{return [];}
}
function cleanExercise(raw){
 if(!raw||typeof raw!=='object')return null;
 const id=String(raw.id||'').trim(),track=String(raw.track||'').trim();
 const category=String(raw.category||'').trim(),name=String(raw.name||'').trim();
 const minutes=Number(raw.minutes),notes=String(raw.notes||'');
 if(!/^[a-zA-Z0-9_-]{1,100}$/.test(id)||!exerciseTracks.has(track)||!category||category.length>140||!name||name.length>180||!Number.isFinite(minutes)||minutes<0||minutes>1440||notes.length>5000)return null;
 return {id,track,category,name,minutes,notes,updatedAt:Number(raw.updatedAt)||0,pendingShared:Boolean(raw.pendingShared),shared:Boolean(raw.shared)};
}
function sharedPayload(item){
 return {id:item.id,track:item.track,category:item.category,name:item.name,minutes:item.minutes,notes:item.notes};
}
function sameExercise(a,b){
 return a&&b&&a.track===b.track&&a.category===b.category&&a.name===b.name&&a.minutes===b.minutes&&a.notes===b.notes;
}
function sharedCache(){
 const value=readExerciseList('tp_shared_exercise_library_v1');
 return value.map(cleanExercise).filter(Boolean).map(item=>({...item,shared:true}));
}
function writeSharedCache(items){
 const key='tp_shared_exercise_library_v1',next=JSON.stringify(items);
 if(localStorage.getItem(key)!==next){
  localStorage.setItem(key,next);
  window.dispatchEvent(new Event('tp-shared-exercises-changed'));
 }
}
function remoteTimestamp(value){
 if(value&&typeof value.toMillis==='function')return value.toMillis();
 if(value instanceof Date)return value.getTime();
 return Number(value)||0;
}
function clearPendingExercises(ids){
 for(const key of ['tp_exercise_library_v1','tp_shared_exercise_library_v1']){
  const items=readExerciseList(key);
  let changed=false;
  const next=items.map(raw=>{
   if(!ids.has(String(raw?.id||''))||!raw?.pendingShared)return raw;
   changed=true;return {...raw,pendingShared:false,shared:true,updatedAt:Date.now()};
  });
  if(changed){
   localStorage.setItem(key,JSON.stringify(next));
   if(key==='tp_shared_exercise_library_v1')window.dispatchEvent(new Event('tp-shared-exercises-changed'));
  }
 }
}
async function syncSharedExerciseLibrary(){
 if(!user||!db)return;
 if(sharedBusy){sharedQueued=true;return;}
 sharedBusy=true;
 try{
  const snapshot=await getDocsFromServer(collection(db,...SHARED_EXERCISES_PATH));
  const remote=new Map();
  snapshot.docs.forEach(document=>{
   const item=cleanExercise({...document.data(),id:document.id});
   if(item)remote.set(item.id,{...item,shared:true,pendingShared:false,updatedAt:remoteTimestamp(document.data().updatedAt)});
  });
  const previous=sharedCache();
  for(const item of previous)if(item.pendingShared)remote.set(item.id,item);
  writeSharedCache([...remote.values()]);

  const pending=new Map();
  const candidates=[...readExerciseList('tp_exercise_library_v1'),...sharedCache()];
  for(const item of candidates){
   const valid=cleanExercise(item);if(!valid)continue;
   const cloud=remote.get(valid.id);
   const isBuiltin=window.TP?.isBuiltInExercise?.(item)===true;
   const needsUpload=Boolean(item.pendingShared)||(!isBuiltin&&(!cloud||(!sameExercise(valid,cloud)&&valid.updatedAt>cloud.updatedAt)));
   if(!needsUpload)continue;
   const current=pending.get(valid.id);
   if(!current||valid.updatedAt>=current.updatedAt)pending.set(valid.id,valid);
  }
  const entries=[...pending.values()];
  for(let offset=0;offset<entries.length;offset+=400){
   const batch=writeBatch(db);
   entries.slice(offset,offset+400).forEach(item=>{
    batch.set(doc(db,...SHARED_EXERCISES_PATH,item.id),{...sharedPayload(item),updatedAt:serverTimestamp()});
   });
   await batch.commit();
  }
  if(entries.length){
   const merged=new Map(sharedCache().map(item=>[item.id,item]));
   for(const item of entries)merged.set(item.id,{...item,pendingShared:false,shared:true,updatedAt:Date.now()});
   writeSharedCache([...merged.values()]);
   clearPendingExercises(new Set(entries.map(item=>item.id)));
  }
  sharedLibraryStatus('Shared exercise library is up to date for signed-in accounts.');
 }catch(error){
  console.warn('Shared exercise library sync failed',error);
  sharedLibraryStatus(error?.code==='permission-denied'
   ?'Could not access the shared library. Your exercises are still saved on this device.'
   :'Shared library is temporarily unavailable. Your exercises are still saved on this device.');
 }finally{
  sharedBusy=false;
  if(sharedQueued){sharedQueued=false;setTimeout(syncSharedExerciseLibrary,0);}
 }
}

function readBase(){try{const value=JSON.parse(localStorage.getItem(META));return value?.uid===user?.uid?value:null;}catch{return null;}}
function setBase(value){base={...value,uid:user.uid};localStorage.setItem(META,JSON.stringify(base));}
function controls(){
 $('syncSignIn').hidden=!!user;$('syncSignOut').hidden=!user;
 $('syncAccount').textContent=user?(`Signed in as ${user.email||user.displayName}`):'Sign in with Google to keep your plans and exercises available on your devices.';
 $('syncSignOut').disabled=busy;$('syncSignIn').disabled=busy;
}
function failure(error){
 console.warn('Automatic planner sync will retry',error);
 const delay=retryDelay;retryDelay=Math.min(60000,retryDelay*2);
 clearTimeout(timer);timer=setTimeout(()=>check(),delay);
}
async function locked(fn){
 if(busy)return;busy=true;controls();
 try{if(navigator.locks)await navigator.locks.request('training-planner-cloud-sync',fn);else await fn();}
 catch(e){failure(e);}finally{busy=false;controls();}
}
function mergeSnapshots(baseData,localData,remoteData){
 const merged={};
 for(const key of KEYS){
  const localValue=localData[key],remoteValue=remoteData[key],baseValue=baseData?.[key];
  if(canonical(localValue)===canonical(remoteValue)){merged[key]=localValue;continue;}
  if(baseData&&canonical(localValue)===canonical(baseValue)){merged[key]=remoteValue;continue;}
  if(baseData&&canonical(remoteValue)===canonical(baseValue)){merged[key]=localValue;continue;}
  if(!baseData&&localValue&&remoteValue&&typeof localValue==='object'&&typeof remoteValue==='object'&&!Array.isArray(localValue)&&!Array.isArray(remoteValue)){merged[key]={...remoteValue,...localValue};continue;}
  if(Array.isArray(localValue)&&Array.isArray(remoteValue)){
   const baseItems=Array.isArray(baseValue)?baseValue:[];
   const identity=item=>item&&typeof item==='object'&&item.id?String(item.id):canonical(item);
   const localMap=new Map(localValue.map(item=>[identity(item),item])),remoteMap=new Map(remoteValue.map(item=>[identity(item),item]));
   const removed=new Set(baseItems.map(identity).filter(id=>!localMap.has(id)||!remoteMap.has(id)));
   const unique=new Map();
   for(const item of [...remoteValue,...localValue])if(!removed.has(identity(item)))unique.set(identity(item),item);
   merged[key]=[...unique.values()];
  }else merged[key]=localValue??remoteValue;
 }
 return merged;
}
async function applyMerged(data,token){
 const before=local();await backupLocal(before,'before-auto-cloud-merge');
 if(token!==epoch)throw Error('Account changed during automatic sync.');
 replaceLocal(localStorage,data,TP.validateBackup);
}
async function upload(expected,token){
 const data=local();await backupLocal(data,'before-cloud-upload');
 if(token!==epoch)throw Error('Account changed during automatic sync.');
 const next=await store.write(data,expected);
 if(token!==epoch)return;
 setBase(next);head=next;retryDelay=5000;
}
async function check(){
 if(!user)return;
 if(busy){clearTimeout(timer);timer=setTimeout(check,1000);return;}
 await locked(async()=>{
  const token=epoch;head=await store.head();if(token!==epoch)return;
  const stored=(()=>{try{return JSON.parse(localStorage.getItem(META));}catch{return null;}})();base=readBase();const localData=local(),localHash=await digest(canonical(localData));
  if(stored?.uid&&stored.uid!==user.uid){if(head){await applyMerged(await store.read(head.version),token);setBase({...head,hash:await digest(canonical(local()))});setTimeout(()=>location.reload(),100);}return;}
  if(!head){await upload(null,token);return;}
  const remoteData=await store.read(head.version);TP.validateBackup(remoteData);
  const remoteHash=await digest(canonical(remoteData));
  if(localHash===remoteHash){setBase({...head,hash:remoteHash});retryDelay=5000;return;}
  const baseData=base?.version?await store.read(base.version).catch(()=>null):null;
  const merged=mergeSnapshots(baseData,localData,remoteData);
  const mergedHash=await digest(canonical(merged)),needsReload=mergedHash!==localHash;
  if(needsReload)await applyMerged(merged,token);
  if(mergedHash!==remoteHash)await upload(head,token);
  else setBase({...head,hash:remoteHash});
  retryDelay=5000;
  if(needsReload)setTimeout(()=>location.reload(),100);
 });
}
$('cloudBtn').onclick=()=>{$('syncDialog').showModal();check();};
$('syncClose').onclick=()=>$('syncDialog').close();
window.PlannerSync={backupLocal:reason=>backupLocal(local(),reason),syncSharedExercises:syncSharedExerciseLibrary};
try{
 if(window.FIREBASE_CONFIG?.projectId!=='wrestling-app-dev')throw Error('Firebase configuration is missing.');
 const testing=['localhost','127.0.0.1'].includes(location.hostname)&&window.TP_EMULATORS;
 const app=initializeApp(testing?{...window.FIREBASE_CONFIG,projectId:'demo-training-planner',apiKey:'demo-key'}:window.FIREBASE_CONFIG),auth=getAuth(app);db=getFirestore(app);
 async function driveRequest(url,options={}){
  const response=await fetch(url,options),body=await response.json().catch(()=>({}));
  if(!response.ok)throw Error(body.error?.message||`Google Drive request failed (${response.status}).`);
  return body;
 }
 async function driveToken(){
  const provider=new GoogleAuthProvider();
  provider.addScope('https://www.googleapis.com/auth/drive.file');
  provider.setCustomParameters({prompt:'consent select_account'});
  const result=await signInWithPopup(auth,provider);
  const credential=GoogleAuthProvider.credentialFromResult(result);
  if(!credential?.accessToken)throw Error('Google did not provide Drive access. Please try signing in again.');
  return credential.accessToken;
 }
 async function findDriveFolder(token,name,parentId){
  const esc=value=>String(value).replace(/\\/g,"\\\\").replace(/'/g,"\\'");
  const parentClause=parentId==="root"?"'root' in parents":`'${esc(parentId)}' in parents`;
  const q=`name = '${esc(name)}' and mimeType = 'application/vnd.google-apps.folder' and ${parentClause} and trashed = false`;
  const params=new URLSearchParams({q,fields:'files(id,name,mimeType,webViewLink)',pageSize:'100'});
  const data=await driveRequest(`https://www.googleapis.com/drive/v3/files?${params}`,{headers:{Authorization:`Bearer ${token}`}});
  return data.files?.[0]||null;
 }
 async function ensureDriveFolder(token,name,parentId){
  const existing=await findDriveFolder(token,name,parentId);if(existing)return existing;
  const metadata={name,mimeType:'application/vnd.google-apps.folder'};
  if(parentId!=='root')metadata.parents=[parentId];
  return driveRequest('https://www.googleapis.com/drive/v3/files?fields=id,name,mimeType,webViewLink',{method:'POST',headers:{Authorization:`Bearer ${token}`,'Content-Type':'application/json'},body:JSON.stringify(metadata)});
 }
 async function savePlanPdf(file,group){
  const allowed=['K–5 Beginners','K–5 Advanced','High Schoolers'];
  if(!allowed.includes(group))throw Error('Please choose one of the three group folders.');
  const token=await driveToken();
  const root=await ensureDriveFolder(token,'Training plans','root');
  const folder=await ensureDriveFolder(token,group,root.id);
  const metadata={name:file.name,mimeType:'application/pdf',parents:[folder.id]};
  const form=new FormData();
  form.append('metadata',new Blob([JSON.stringify(metadata)],{type:'application/json'}));
  form.append('file',file,file.name);
  const uploaded=await driveRequest('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,webViewLink',{method:'POST',headers:{Authorization:`Bearer ${token}`},body:form});
  return {id:uploaded.id,url:uploaded.webViewLink||''};
 }
 window.PlannerDrive={savePlanPdf};

 // Emulator configuration can only be enabled on loopback hosts.
 if(testing){connectAuthEmulator(auth,'http://127.0.0.1:9098',{disableWarnings:true});connectFirestoreEmulator(db,'127.0.0.1',8088);}
 $('syncSignIn').onclick=()=>locked(async()=>{const provider=new GoogleAuthProvider();provider.setCustomParameters({prompt:'select_account'});await signInWithPopup(auth,provider);setTimeout(check,150);});
 $('syncSignOut').onclick=()=>locked(async()=>{clearTimeout(timer);await signOut(auth);});
 onAuthStateChanged(auth,current=>{epoch++;user=current;store=user?cloudStore(db,user.uid):null;base=readBase();head=null;controls();sharedLibraryStatus(user?'':'Sign in to load shared exercises.');if(user){setTimeout(check,100);setTimeout(syncSharedExerciseLibrary,250);}});
 window.addEventListener('tp-data-changed',()=>{clearTimeout(timer);timer=setTimeout(check,700);});
 window.addEventListener('tp-exercise-library-changed',()=>{clearTimeout(sharedSyncTimer);sharedSyncTimer=setTimeout(syncSharedExerciseLibrary,700);});
 window.addEventListener('tp-exercise-library-opened',syncSharedExerciseLibrary);
 window.addEventListener('focus',()=>{if(!document.hidden){check();syncSharedExerciseLibrary();}});
 window.addEventListener('online',()=>{check();syncSharedExerciseLibrary();});
 window.addEventListener('storage',e=>{if(KEYS.includes(e.key)||e.key===META){clearTimeout(timer);timer=setTimeout(check,700);}if(e.key==='tp_shared_exercise_library_v1')window.dispatchEvent(new Event('tp-shared-exercises-changed'));});
 setInterval(()=>{if(!document.hidden){check();if($('libraryDialog')?.open)syncSharedExerciseLibrary();}},30000);
}catch(e){failure(e);$('syncSignIn').disabled=true;}
