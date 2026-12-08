(() => {
  'use strict';
  const defaults={wrestling:['Roll Call and Announcements','Warm-up','Introduction of New Techniques or Drills','Live Wrestling (High Pace Drills)','Strength and Skill Based Activities','Cool Down Closing and Visualization','Announcements'],lifting:['Introduction','Warm-up','Strength','Power','Cool-down'],mental:['Introduction','Breathing','Visualization','Decision-making','Reflection']};
  const legacy={wrestling:['Calentamiento','Técnica','Combate','Vuelta a la calma'],lifting:['Calentamiento','Fuerza','Potencia','Vuelta a la calma'],mental:['Respiración','Visualización','Toma de decisiones','Reflexión']};
  const categoryNames={'Introducción':'Roll Call and Announcements','Introduction':'Roll Call and Announcements','Calentamiento':'Warm-up','Technique':'Introduction of New Techniques or Drills','Técnica':'Introduction of New Techniques or Drills','Live wrestling':'Live Wrestling (High Pace Drills)','Combate':'Live Wrestling (High Pace Drills)','Vuelta a la calma':'Cool-down','Fuerza':'Strength','Potencia':'Power','Respiración':'Breathing','Visualización':'Visualization','Toma de decisiones':'Decision-making','Reflexión':'Reflection','Otros':'Other'};
  const englishCategory=name=>categoryNames[name]||name;
  const categoryForTrack=(name,track)=>track==='wrestling'&&englishCategory(name)==='Cool-down'?'Cool Down Closing and Visualization':englishCategory(name);
  const cooldownItems=["Light jog cool down","Slow walk around the mat","Deep breathing reset","Box breathing","Breathing while lying on the mat","Controlled inhale and exhale","Full body relaxation","Neck stretch","Shoulder stretch","Triceps stretch","Chest opener stretch","Wrist and forearm stretch","Hip flexor stretch","Hamstring stretch","Quad stretch","Groin stretch","Butterfly stretch","Pigeon stretch","Child’s pose","Cobra stretch","Downward dog stretch","Low lunge stretch","Seated forward fold","Figure-four stretch","Calf stretch","Ankle mobility reset","Partner assisted stretching","Foam rolling","Light band shoulder mobility","Post-practice gratitude circle","Team huddle closing","Coach message of the day","Athlete reflection","One thing learned today","One thing to improve tomorrow","Best effort moment","Mental reset after practice","Eyes-closed breathing","Lie on the mat and visualize a full match","Visualize the first whistle","Visualize staying calm under pressure","Visualize defending the first attack","Visualize scoring the first point","Visualize finishing a single leg","Visualize finishing a double leg","Visualize finishing a high crotch","Visualize escaping a bad position","Visualize winning a scramble","Visualize scoring near the edge","Visualize controlling center mat","Visualize recovering after giving up points","Visualize winning the last exchange","Visualize wrestling with confidence","Visualize hand fighting with pressure","Visualize hitting your best move","Visualize chaining attacks","Visualize defending and re-attacking","Visualize winning in overtime","Visualize hearing the final whistle","Visualize raising your hand after victory","Visualize winning a tournament","Visualize stepping onto the podium","Visualize receiving the gold medal","Visualize representing your team with pride","Visualize staying disciplined during hard matches","Visualize walking into the arena confident","Visualize warming up before finals","Visualize beating a tough opponent","Visualize bouncing back after a mistake","Visualize executing the game plan","Visualize your coach giving instructions","Visualize your teammates supporting you","Visualize shaking hands with respect","Visualize becoming a champion","Positive self-talk repetition","Repeat: I am ready","Repeat: I stay calm","Repeat: I control my position","Repeat: I can defend and score","Repeat: I finish strong","Repeat: I trust my training","Repeat: I wrestle with purpose","Repeat: I compete with courage","Repeat: I am prepared","Repeat: I belong here"];
  const warmupItems=[
    ['High knees',''],['Butt kicks',''],['Side shuffles',''],['Carioca / grapevine',''],
    ['Backpedal',''],['Progressive short sprints',''],['Seal jacks',''],
    ['Jog with direction changes',''],['Jog + sprawls on whistle',''],['Jog + shots on whistle',''],
    ['Bear crawl',''],['Crab walk',''],['Duck walk',''],['Frog jumps',''],['Bunny hops',''],['Army crawl',''],
    ['Pummeling to Attack (Greco-Roman Pummeling)',''],['Shot-to-Feet Recovery (Return to Starting Position)',''],['Sit-Out Motion (All Directions)',''],
    ['Headstand to Front Roll',''],['Handstand to Front Roll',''],['Back Roll to Headstand',''],['Back Roll to Handstand',''],
    ['Cartwheel (Repeat on the Same Side)',''],['Roundoff',''],['Roundoff to Toe Touch to Back Roll',''],
    ['Synchronized Bear Crawl (Both Hands and Both Legs Move Together) - Forward',''],
    ['Synchronized Bear Crawl (Both Hands and Both Legs Move Together) - Backward',''],
    ['Music-Based Coordination: Side-to-Side',''],['Music-Based Coordination: Forward and Backward',''],
    ['Music-Based Coordination: One Hand Forward, One Hand Backward',''],
    ['Music-Based Coordination: Opposite Hands Side-to-Side',''],
    ['Partner Leapfrog',''],['Partner-Assisted Front Handspring',''],['Partner-Assisted Back Handspring',''],
    ['Partner Bridge Carries',''],['Partner Fireman’s Carry Walk',''],['Partner Front Rolls',''],
    ['Partner Back Rolls',''],['Partner Wheelbarrow Hops',''],
    ['Jog',''],['Hands Forward',''],['Backward Run',''],['Skipping',''],
    ['Touching High Knees (Same and Opposite Side)',''],['Back and Front Ankle Touch',''],
    ['Combined Back and Front Ankle Touch',''],['Jump and Touch Knees on a Clap',''],
    ['360° Turn on a Clap (Both Directions)',''],['Flying Push-Ups',''],['Push-Up to Back',''],
    ['Ninja Stand-Up',''],['Rocking Chair (Hands-Free and Holding Ankles)',''],
    ['Headstand Circle',''],['Knee Slide (Three Each Side, One Hand Down)',''],
    ['Knee-to-Feet to High Jumps',''],['Front Handspring',''],
    ['Roundoff to 360° Turn and Back Roll','']
  ];
  const coachWarmupItems=[['Agility and foot speed drills',''],['Core and coordination',''],['Front Roll',''],['Back Roll','']];
  const strengthItems=['Sprawl jumps','Bear crawl forward','Bear crawl backward','Bear crawl lateral','Crab walk forward','Crab walk backward','Plank shoulder taps','Push-up to shoulder tap','Partner push resistance','Partner pull resistance','Partner stance push-pull','Shot defense reaction','Hip pop reaction','Core stabilization plank','Side plank hold','Hollow body hold','Superman hold','Sit-outs','Hip heists','Technical stand-ups','Squat jumps','Broad jumps','Split squat jumps','Lateral bounds','Skater jumps','Tuck jumps','Burpees','Medicine ball slams','Medicine ball chest pass','Medicine ball rotational throw','Band-resisted shots','Band-resisted sprawls','Partner bear crawl chase','Rope climbs','Farmer carries','Sandbag carries','Sandbag cleans','Partner carries','Fireman’s carry walk','Wall sits','Walking lunges','Reverse lunges','Cossack squats','Push-ups','Pull-ups','Chin-ups','Dips','Battle ropes','Sled push','Sled pull','Short explosive sprawls'];
  const techniqueItems=["Stance and motion","Level change drill","Penetration step","Knee slide penetration","Motion to level change","Motion to penetration step","Fake shot drill","Shadow shot entry","Shadow single leg entry","Shadow double leg entry","Shadow high crotch entry","Shot to feet recovery","Shot and reshot","Shot to cut the corner","Single leg entry without finish","Double leg entry without finish","High crotch entry without finish","Low single entry motion","Sweep single entry motion","Ankle pick motion","Hand touch to shot","Partner hand-touch reaction","Mirror stance motion","Partner mirror drill","Wrist control setup","Inside and Outside Tie Setup","Collar tie setup","Elbow pass setup","Snap down setup","Arm drag setup","2-on-1 setup","Russian tie entry","Underhook entry","Underhook and Overhook entry","Head position battle","Push-pull setup","Circle to angle","Create angle drill","Clear tie and attack","Hand fight to level change","Hand fight to single leg","Hand fight to double leg","Hand fight to high crotch","Pummeling to attack","Underhook to knee tap","Underhook to single leg","Snap down to front headlock","Front headlock position entry","Sprawl to front headlock","Front headlock to go-behind","Single leg finish position","Double leg finish position","High crotch finish position","Run the pipe drill","Shelf the leg drill","Crackdown position drill","Whizzer position drill","Limp leg drill","Hip pressure drill","Down block drill","Down block to re-attack","Sprawl, circle, face","Sprawl to go-behind","Baseline defense movement","Sit-out motion","Switch motion","Stand-up motion","Hip heist motion","Granby motion","Mat Return Footwork (Hips to the Mat, No Shoulder)","Overhook Control","Outside Step","Inside Kick","Inside Kick to Ankle Pick","Lift position entry","Gut wrench position drill","Lace position drill","Tilt position drill","Par terre pressure drill","Technique chain drill","Position freeze drill","Finish on whistle drill","Top/Bottom Switch Routine","Fake: Touch the Floor","Fake: L-Shape","Fake: Squeeze the Limbs","Misdirection Knee Pull","Underhook Variation: Lift the Elbow","Underhook Variation: Pressure on the Far Shoulder","Underhook Variation: Pull the Opponent In Close","Underhook Entry from a Single Leg","Underhook Entry from an Overhook","Underhook Entry from a 2-on-1","Underhook to Inside Trip","Overhook to Inside Kick","Inside Kick to Ankle Pick","Overhook Control","Outside Step","Headlock Pin and Pin Control","Fireman’s Carry Entry","High Crotch vs. Single Leg vs. Knee Slide Entries"];
  const liveItems=["First attack wins","First score wins","30-second takedown match","20-second score or defend","One-minute neutral live","Short-time defense, winning by 1","Short-time offense, losing by 1","Sudden victory takedown","Push-out / edge control situation","Center mat control drill","Start from hand fight","Start from collar tie","Start from inside tie","Start from 2-on-1","Start from underhook","Start from over-under position","Start from front headlock","Start from single leg position","Start from high crotch position","Start from double leg position","Start from low single position","Start from crackdown position","Start from whizzer position","Start from opponent on your leg","Start with one athlete already in on a shot","Start with defender sprawled","Start with attacker on knees","Start from go-behind position","Start from rear standing position","Start from mat return position","Start from par terre top","Start from par terre bottom","Gut wrench live","Lace position live","Tilt position live","Front headlock live finish","Single leg finish live","Double leg finish live","High crotch finish live","Whizzer defense live","Sprawl and re-attack live","Down block to score live","Shot defense reaction live","Hand fight to score live","Snap down to score live","Underhook to score live","2-on-1 to score live","Re-attack only live","Defense-only live","Offense-only live","Bottom escape live","Top control live","Mat return live","Wall / boundary wrestling","Circle back to center drill","Score and reset","Score, continue wrestling","Chain wrestling live","Three-shot minimum live","No backing up live","Hands-only setup to shot","Must score from setup","Must clear tie before attacking","Must re-attack after defending","Must finish within 10 seconds","Must hold position for 10 seconds","Two takedowns to win","Best of three takedowns","King of the mat","Shark bait drill","Fresh partner every 30 seconds","Fresh partner every minute","High pace scramble live","Scramble to score","Bad position recovery live","Protect the lead drill","Comeback drill","Down by 2 with 30 seconds left","Up by 2 with 30 seconds left","Last takedown wins","First exposure wins","Freestyle exposure live","Greco pummeling live","Greco body lock live","Par terre turn or defend","Coach whistle reaction live","Random position live","Situation call-out live","Match pace goes","3 x 30-second live goes","5 x 1-minute live goes","2-minute hard live","Full match simulation"];
  const announcementItems=["Remember to eat well before and after practice","Hydrate throughout the day","Bring your water bottle to every practice","Get enough sleep every night","Take recovery seriously","Respect your body and listen to pain signals","Manage your weight the right way","Do not cut weight in unhealthy ways","Eat clean during competition week","Avoid junk food before tournaments","Pack healthy snacks for long tournament days","Stay consistent with your nutrition","Keep your gear clean","Bring wrestling shoes every day","Bring running shoes when needed","Bring extra clothes after practice","Wash your knee pads regularly","Trim your fingernails","Shower immediately after practice","Report any skin issues right away","Respect your teammates","Respect your coaches","Respect your parents and supporters","Be on time","Be ready before practice starts","No excuses, just effort","Stay disciplined outside the wrestling room","Surround yourself with good people","Choose friends who push you to be better","Stay away from negative influences","Protect your focus","Take care of your grades","Be responsible at school","Be a leader in the classroom","Be a leader in the wrestling room","Help younger teammates","Encourage your teammates","Celebrate team success","Learn from losses","Do not let one bad day define you","Control what you can control","Stay humble after wins","Stay hungry after losses","Keep a positive attitude","Trust the process","Practice with purpose","Compete with courage","Stay mentally strong","Visualize your goals daily","Write down your goals","Review your goals every week","Ask questions when you do not understand","Communicate with coaches","Tell coaches about injuries early","Take care of your mental health","Do your recovery work","Stretch after practice","Ice or recover when needed","Prepare your bag the night before","Check tournament times early","Know your weight class","Know your competition schedule","Stay ready for weigh-ins","Represent the team with pride","Represent your family with pride","Represent yourself with discipline","Remember why you started","Leave the room better than you found it","Clean up after yourself","Keep the mat area clean","No phones during practice","Be present","Give full effort until the final whistle","Finish every drill strong","Be coachable","Body language matters","Champions do the little things right","Consistency beats motivation","Discipline creates confidence","Your habits become your results","Eat right, sleep right, train right","Good choices outside practice win matches","Take pride in doing hard things","Every practice is a chance to improve","Today’s effort becomes tomorrow’s result"];
  const key=s=>String(s).trim().normalize('NFKC').toLocaleLowerCase();
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
  function normalize(plan){
    const track=defaults[plan.track]?plan.track:'wrestling';
    const categories=Array.isArray(plan.categories)?plan.categories.filter(c=>typeof c==='string'&&c.trim()).map(c=>categoryForTrack(c,track)):[...defaults[track]];
    for(const category of defaults[track])if(!categories.includes(category))categories.push(category);
    const rows=plan.rows.map((r,i)=>[String(r[0]||''),Math.max(0,Number(r[1])||0),String(r[2]||''),categoryForTrack(String(r[3]||legacy[track][i]||'Other'),track),String(r[4]||'')]).filter(r=>!(r[3]==='Warm-up'&&key(r[0])==='warm-up + movement'));
    for(const r of rows)if(!categories.includes(r[3]))categories.push(r[3]);
    return {...plan,schemaVersion:2,warmupMinutes:Math.max(0,Number(plan.warmupMinutes??15)||0),categories:[...new Set(categories)],rows};
  }
  function attach({getState,cache,render,toast,read,persist,savePlan,getSettings,updateProgress}){
    const $=id=>document.getElementById(id);
    let library=read('tp_exercise_library_v1',[]);if(!Array.isArray(library))library=[];
    library=library.map(item=>({...item,category:categoryForTrack(item.category,item.track)}));
    let sharedLibrary=read('tp_shared_exercise_library_v1',[]);if(!Array.isArray(sharedLibrary))sharedLibrary=[];
    sharedLibrary=sharedLibrary.map(item=>({...item,category:categoryForTrack(item.category,item.track),shared:true}));
    function combinedLibrary(){
      const items=[],ids=new Set(),signatures=new Set();
      for(const item of [...sharedLibrary,...library]){
        const id=String(item.id||''),signature=[item.track,key(item.category),key(item.name)].join('|');
        if((id&&ids.has(id))||signatures.has(signature))continue;
        if(id)ids.add(id);signatures.add(signature);items.push(item);
      }
      return items;
    }
    // Preserve saved exercise entries during restore and cloud migration.
    const starterItems=[
      ['Discuss the Tournament','0',''],
      ['Discuss the Camp','0',''],
      ['Discuss Upcoming Vacations','0',''],
      ['Open Floor: Does Anyone Have Anything to Share?','0',''],
      ['Joke of the Day','0','Share a quick, age-appropriate joke to build team connection.']
    ];
    function isBuiltInExercise(item){
      if(!item||typeof item!=='object')return false;
      const track=String(item.track||''),category=key(item.category),name=key(item.name);
      const contains=(items)=>items.some(entry=>key(Array.isArray(entry)?entry[0]:entry)===name);
      if(track==='wrestling'){
        if(category===key('Roll Call and Announcements')&&contains(starterItems))return true;
        if(category===key('Warm-up')&&contains([...warmupItems,...coachWarmupItems]))return true;
        if(category===key('Strength and Skill Based Activities')&&contains(strengthItems))return true;
        if(category===key('Introduction of New Techniques or Drills')&&contains(techniqueItems))return true;
        if(category===key('Live Wrestling (High Pace Drills)')&&contains(liveItems))return true;
        if(category===key('Cool Down Closing and Visualization')&&contains(cooldownItems))return true;
        if(category===key('Announcements')&&contains(announcementItems))return true;
      }
      const samplePlans={
        wrestling:['Warm-up + movement','Technique: single-leg chain','Live goes: score first','Cool down + review'],
        lifting:['Dynamic warm-up','Lower-body strength','Power + med ball','Mobility / recovery'],
        mental:['Breathing reset','Visualization: first score','Decision game','Journal + cue words']
      };
      return contains(samplePlans[track]||[]);
    }
    const removedLibraryItems={
      'Roll Call and Announcements':['Attendance Check','Goals'],
      'Warm-up':['Circles around the mat','Jumping jacks','Light jog','Light shadow wrestling'],
      'Introduction of New Techniques or Drills':['Back trip setup','Coach command technique reps','Partner walk-through reps','Slow motion technique reps','Step-slide in stance']
    };
    let libraryUpdated=false;
    for(const [category,names] of Object.entries(removedLibraryItems)){
      const remove=new Set(names.map(key));
      const before=library.length;
      library=library.filter(item=>!(item.track==='wrestling'&&key(item.category)===key(category)&&remove.has(key(item.name))));
      if(library.length!==before)libraryUpdated=true;
    }
    const oldMatReturn=library.find(item=>item.track==='wrestling'&&key(item.category)==='introduction of new techniques or drills'&&key(item.name)==='mat return footwork');
    if(oldMatReturn){
      const updatedMatReturn=library.find(item=>item.track==='wrestling'&&key(item.category)==='introduction of new techniques or drills'&&key(item.name)==='mat return footwork (hips to the mat, no shoulder)');
      if(updatedMatReturn)library=library.filter(item=>item.id!==oldMatReturn.id);
      else {
        oldMatReturn.name='Mat Return Footwork (Hips to the Mat, No Shoulder)';
        oldMatReturn.notes='Bring the hips to the mat; do not land on the shoulder.';
      }
      libraryUpdated=true;
    }
    const libraryRenames={'Introduction of New Techniques or Drills':{'inside tie setup':'Inside and Outside Tie Setup','overhook entry':'Underhook and Overhook Entry'}};
    for(const [category,renames] of Object.entries(libraryRenames)){
      for(const item of library){
        if(item.track!=='wrestling'||key(item.category)!==key(category))continue;
        const target=renames[key(item.name)];
        if(!target)continue;
        const duplicate=library.find(other=>other.id!==item.id&&other.track===item.track&&key(other.category)===key(item.category)&&key(other.name)===key(target));
        if(duplicate)library=library.filter(other=>other.id!==item.id);
        else item.name=target;
        libraryUpdated=true;
      }
    }
    if(libraryUpdated)persist('tp_exercise_library_v1',library);
    let seeded=false;
    for(const [name,minutes,notes] of starterItems){
      if(!library.some(x=>x.track==='wrestling'&&x.category==='Roll Call and Announcements'&&key(x.name)===key(name))){
        library.push({id:crypto.randomUUID(),track:'wrestling',category:'Roll Call and Announcements',name,minutes:Number(minutes),notes});seeded=true;
      }
    }
    if(seeded)persist('tp_exercise_library_v1',library);
    let warmupTemplates=read('tp_warmup_templates',[]);if(!Array.isArray(warmupTemplates))warmupTemplates=[];
    let warmupSeeded=false;
    for(const [name,notes] of [...warmupItems,...coachWarmupItems]){
      if(!library.some(x=>x.track==='wrestling'&&x.category==='Warm-up'&&key(x.name)===key(name))){library.push({id:crypto.randomUUID(),track:'wrestling',category:'Warm-up',name,minutes:0,notes});warmupSeeded=true;}
    }
    if(warmupSeeded)persist('tp_exercise_library_v1',library);
    let strengthSeeded=false;
    for(const name of strengthItems){
      if(!library.some(x=>x.track==='wrestling'&&x.category==='Strength and Skill Based Activities'&&key(x.name)===key(name))){library.push({id:crypto.randomUUID(),track:'wrestling',category:'Strength and Skill Based Activities',name,minutes:0,notes:''});strengthSeeded=true;}
    }
    if(strengthSeeded)persist('tp_exercise_library_v1',library);
    const techniqueNotes={
      'Mat Return Footwork (Hips to the Mat, No Shoulder)':'Bring the hips to the mat; do not land on the shoulder.',
      'Fake: Touch the Floor':'Use a quick level change and hand touch to draw a defensive reaction, then attack.',
      'Fake: L-Shape':'Create an L-shaped motion with the hands and level change to move the opponent before attacking.',
      'Fake: Squeeze the Limbs':'Use controlled pressure on the opponent’s arms to create an opening; keep the motion safe and technical.',
      'Misdirection Knee Pull':'Pull the opponent’s knee across your center line while stepping to an angle.',
      'Underhook Variation: Lift the Elbow':'Lift the opponent’s elbow to clear space and establish a strong underhook.',
      'Underhook Variation: Pressure on the Far Shoulder':'Drive controlled pressure through the far shoulder while maintaining head position.',
      'Underhook Variation: Pull the Opponent In Close':'Bring the opponent close to establish chest-to-chest control and a secure underhook.',
      'Underhook Entry from a Single Leg':'Use the single-leg position to come up and secure the underhook.',
      'Underhook Entry from an Overhook':'Clear the overhook and swim inside to establish the underhook.',
      'Underhook Entry from a 2-on-1':'Use the 2-on-1 control to create an opening and secure the underhook.',
      'Underhook to Inside Trip':'Maintain upper-body control, step inside, and finish with an inside trip.',
      'Overhook to Inside Kick':'Use the overhook to control the opponent while executing an inside kick.',
      'Inside Kick to Ankle Pick':'Use the inside kick to draw a reaction, then change levels and secure the ankle pick.',
      'Headlock Pin and Pin Control':'Practice safe headlock positioning, pressure, and control through the finish.',
      'Fireman’s Carry Entry':'Set up the fireman’s carry from a controlled tie and finish with safe positioning.',
      'High Crotch vs. Single Leg vs. Knee Slide Entries':'Compare the entries, body position, and transitions for each attack.'
    };
    let techniqueSeeded=false;
    for(const name of techniqueItems){
      if(!library.some(x=>x.track==='wrestling'&&x.category==='Introduction of New Techniques or Drills'&&key(x.name)===key(name))){
        library.push({id:crypto.randomUUID(),track:'wrestling',category:'Introduction of New Techniques or Drills',name,minutes:0,notes:techniqueNotes[name]||''});techniqueSeeded=true;
      }
    }
    if(techniqueSeeded)persist('tp_exercise_library_v1',library);
    let liveSeeded=false;
    for(const name of liveItems){
      if(!library.some(x=>x.track==='wrestling'&&x.category==='Live Wrestling (High Pace Drills)'&&key(x.name)===key(name))){
        library.push({id:crypto.randomUUID(),track:'wrestling',category:'Live Wrestling (High Pace Drills)',name,minutes:0,notes:''});liveSeeded=true;
      }
    }
    if(liveSeeded)persist('tp_exercise_library_v1',library);
    let cooldownSeeded=false;
    for(const name of cooldownItems){
      if(!library.some(x=>x.track==='wrestling'&&x.category==='Cool Down Closing and Visualization'&&key(x.name)===key(name))){
        library.push({id:crypto.randomUUID(),track:'wrestling',category:'Cool Down Closing and Visualization',name,minutes:0,notes:''});cooldownSeeded=true;
      }
    }
    if(cooldownSeeded)persist('tp_exercise_library_v1',library);
    let announcementsSeeded=false;
    for(const name of announcementItems){
      if(!library.some(x=>x.track==='wrestling'&&x.category==='Announcements'&&key(x.name)===key(name))){
        library.push({id:crypto.randomUUID(),track:'wrestling',category:'Announcements',name,minutes:0,notes:''});announcementsSeeded=true;
      }
    }
    if(announcementsSeeded)persist('tp_exercise_library_v1',library);
    function warmupLibraryItems(){return combinedLibrary().filter(x=>x.track==='wrestling'&&key(x.category)==='warm-up').sort((a,b)=>a.name.localeCompare(b.name));}
    function selectedWarmupItems(state){
      const selected=state.warmupMode||'coach';
      if(selected==='coach')return coachWarmupItems.map(([name,notes])=>warmupLibraryItems().find(x=>key(x.name)===key(name))||({name,minutes:0,notes}));
      if(selected==='custom')return warmupLibraryItems();
      return (warmupTemplates.find(t=>`template:${t.id}`===selected)?.rows||[]).map(r=>({id:r[4],name:r[0],minutes:r[1],notes:r[2]}));
    }
    function warmupPanel(state,category){
      if(category!=='Warm-up'||state.track!=='wrestling')return '';
      const selected=state.warmupMode||'coach';
      const options=[['coach','Coach Jaime Warm-up'],['custom','All Library Exercises'],...warmupTemplates.map(t=>[`template:${t.id}`,t.name])];
      const allItems=warmupLibraryItems(),groupItems=selectedWarmupItems(state);
      const itemList=allItems.map(item=>{
        const included=state.rows.some(r=>r[3]==='Warm-up'&&key(r[0])===key(item.name));
        const action=included?'Remove':'Add',attribute=included?'data-warmup-remove':'data-warmup-add';
        return `<div class="warmup-item${included?' in-plan':''}"><span>${esc(item.name)}${item.shared?'<small>Shared across accounts</small>':''}</span><button type="button" ${attribute}="${esc(item.id)}">${action}</button></div>`;
      }).join('');
      const updateButton=selected.startsWith('template:')?'<button type="button" data-warmup-update-template>Update selected group</button>':'';
      const addLabel=selected==='custom'?'Add all library exercises':'Add selected warm-up group';
      return `<details class="warmup-controls"><summary>Warm-up setup · ${Math.max(0,Number(state.warmupMinutes)||0)} min</summary><div class="warmup-content"><label>Warm-up group<select data-warmup-mode>${options.map(([value,label])=>`<option value="${esc(value)}"${value===selected?' selected':''}>${esc(label)}</option>`).join('')}</select></label><p class="warmup-library-help">${groupItems.length} exercises in the selected group. Add or remove individual exercises below.</p><div class="warmup-items">${itemList||'<p>No Warm-up exercises in the library yet.</p>'}</div><div class="section-actions"><button type="button" data-warmup-add-all>${addLabel}</button>${updateButton}<button type="button" data-warmup-save>Save plan</button><button type="button" data-warmup-save-template>Save as new group</button></div></div></details>`;
    }
    function remember(row,publish=true){
      const name=String(row[0]||'').trim();if(!name)return;
      const state=getState(),all=combinedLibrary();
      const same=all.find(x=>x.track===state.track&&key(x.category)===key(row[3])&&key(x.name)===key(name));
      const existing=all.find(x=>x.id===row[4]&&x.track===state.track&&key(x.category)===key(row[3]));
      const id=same?.id||existing?.id||crypto.randomUUID();
      const isShared=Boolean(sharedLibrary.some(x=>x.id===id)||same?.shared||existing?.shared);
      const item={id,track:state.track,category:row[3],name,minutes:row[1],notes:row[2],updatedAt:Date.now(),pendingShared:Boolean(publish)};
      if(isShared){
        sharedLibrary=[...sharedLibrary.filter(x=>x.id!==id),{...item,shared:true}];
        if(persist('tp_shared_exercise_library_v1',sharedLibrary)){
          row[4]=id;
          if(publish)window.dispatchEvent(new CustomEvent('tp-exercise-library-changed',{detail:{exercise:item}}));
        }
      }else{
        library=library.filter(x=>x.id!==id&&(!existing||x.id!==existing.id));
        library.push(item);
        if(persist('tp_exercise_library_v1',library)){
          row[4]=id;
          if(publish)window.dispatchEvent(new CustomEvent('tp-exercise-library-changed',{detail:{exercise:item}}));
        }
      }
    }
    function rememberAll(){const state=getState();state.rows.filter(r=>!r[4]).forEach(row=>{const builtIn=isBuiltInExercise({track:state.track,category:row[3],name:row[0]});remember(row,!builtIn);});}
    function renderRows(){
      const state=getState(),warmupWasOpen=Boolean($('rows').querySelector('.warmup-controls')?.open);
      $('rows').innerHTML=state.categories.map((category,c)=>{
        const items=state.rows.map((r,i)=>({r,i})).filter(x=>x.r[3]===category);const isWarmup=category==='Warm-up';
        const count=combinedLibrary().filter(x=>x.track===state.track&&key(x.category)===key(category)).length;
        const color=getSettings?.().categoryColors?.[category]||getSettings?.().color||'#982b2e';
        const isEmpty=!items.length&&!isWarmup;
        const sectionId=`plan-section-${c}`;
        return `<section id="${sectionId}" class="exercise-section${isEmpty?' is-empty':''}" style="--section-color:${esc(color)}"><div class="section-heading"><h3>${esc(category)}</h3>${isWarmup?'<label class="warmup-section-time">Time (min)<input type="number" min="0" max="1440" data-warmup-duration value="'+Math.max(0,Number(state.warmupMinutes)||0)+'"></label>':''}<span data-section-total="${c}">${isWarmup?Math.max(0,Number(state.warmupMinutes)||0):items.reduce((n,x)=>n+x.r[1],0)} min</span><button type="button" data-delete-section="${c}" aria-label="Delete section ${esc(category)}">×</button></div>${warmupPanel(state,category)}${items.map(({r,i})=>isWarmup ? `<div class="row warmup-row"><label class="warmup-name">Exercise<input data-i="${i}" data-k="0" maxlength="180" value="${esc(r[0])}" placeholder="Exercise or point name"></label><button type="button" class="remove" data-remove="${i}" aria-label="Remove exercise from session">×</button><details class="activity-notes"><summary>Details <span aria-hidden="true">⌄</span></summary><textarea data-i="${i}" data-k="2" maxlength="5000" rows="2" placeholder="Repetitions, instructions, or coaching points…">${esc(r[2])}</textarea></details></div>` : `<div class="row"><label>Exercise / point<input data-i="${i}" data-k="0" maxlength="180" value="${esc(r[0])}" placeholder="Exercise or point name"></label><label>Min<input type="number" min="0" max="1440" data-i="${i}" data-k="1" value="${r[1]}"></label><button type="button" class="remove" data-remove="${i}" aria-label="Remove exercise from session">×</button><details class="activity-notes"><summary>Details <span aria-hidden="true">⌄</span></summary><textarea data-i="${i}" data-k="2" maxlength="5000" rows="2" placeholder="Repetitions, instructions, or coaching points…">${esc(r[2])}</textarea></details></div>`).join('')||'<p class="empty-section">Add coaching points or exercises to this section.</p>'}<div class="section-actions"><button type="button" data-add-exercise="${c}">+ Add exercise</button><button type="button" data-library="${c}">Library · ${count}</button></div></section>`;
      }).join('');
      const currentWarmup=$('rows').querySelector('.warmup-controls');if(currentWarmup)currentWarmup.open=warmupWasOpen;
      const jump=$('sectionJump');if(jump)jump.innerHTML=state.categories.map((category,c)=>`<button type="button" data-jump-section="${c}">${esc(category)}</button>`).join('');
    }
    $('sectionJump')?.addEventListener('click',e=>{const button=e.target.closest('[data-jump-section]');if(!button)return;const target=$(`plan-section-${Number(button.dataset.jumpSection)}`);if(!target)return;document.querySelectorAll('#sectionJump button').forEach(x=>x.removeAttribute('aria-current'));button.setAttribute('aria-current','location');target.scrollIntoView({behavior:'smooth',block:'start'});});
    function updateSummary(){const state=getState();state.categories.forEach((category,c)=>{const total=$('rows').querySelector(`[data-section-total="${c}"]`);if(total)total.textContent=(category==='Warm-up'?Math.max(0,Number(state.warmupMinutes)||0):state.rows.filter(r=>r[3]===category).reduce((n,r)=>n+r[1],0))+' min';if(category==='Warm-up'){const summary=$('rows').querySelector('.warmup-controls>summary');if(summary)summary.textContent='Warm-up setup · '+Math.max(0,Number(state.warmupMinutes)||0)+' min';}const button=$('rows').querySelector(`[data-library="${c}"]`);if(button)button.textContent='Library · '+combinedLibrary().filter(x=>x.track===state.track&&key(x.category)===key(category)).length;});}
    function add(category){const state=getState();state.rows.push(['',0,'',category,'']);cache();render();$('rows').querySelector(`[data-i="${state.rows.length-1}"][data-k="0"]`).focus();}
    $('rows').addEventListener('click',e=>{
      const b=e.target.closest('button');if(!b)return;const state=getState();
      if(b.dataset.warmupSave!==undefined){savePlan?.();return;}
      if(b.dataset.warmupAdd!==undefined){const item=warmupLibraryItems().find(x=>x.id===b.dataset.warmupAdd||x.name===b.dataset.warmupAdd);if(item&&!state.rows.some(r=>r[3]==='Warm-up'&&key(r[0])===key(item.name))){state.rows.push([item.name,item.minutes,item.notes,'Warm-up',item.id]);cache();render();toast('Exercise added to Warm-up setup');}return;}
      if(b.dataset.warmupRemove!==undefined){const item=warmupLibraryItems().find(x=>x.id===b.dataset.warmupRemove);if(item){state.rows=state.rows.filter(r=>!(r[3]==='Warm-up'&&key(r[0])===key(item.name)));cache();render();toast('Exercise removed from Warm-up setup');}return;}
      if(b.dataset.warmupAddAll!==undefined){selectedWarmupItems(state).forEach(item=>{if(item.name&&!state.rows.some(r=>r[3]==='Warm-up'&&key(r[0])===key(item.name)))state.rows.push([item.name,Math.max(0,Number(item.minutes)||0),String(item.notes||''),'Warm-up',String(item.id||'')]);});cache();render();toast('Selected Warm-up group added to the plan');return;}
      if(b.dataset.warmupUpdateTemplate!==undefined){const selected=state.warmupMode||'',template=warmupTemplates.find(t=>`template:${t.id}`===selected);if(!template){toast('Select a saved Warm-up group to update.');return;}template.rows=state.rows.filter(r=>r[3]==='Warm-up').map(r=>[...r]);persist('tp_warmup_templates',warmupTemplates);cache();render();toast('Warm-up group updated');return;}
      if(b.dataset.warmupSaveTemplate!==undefined){const rows=state.rows.filter(r=>r[3]==='Warm-up');if(!rows.length){toast('Add at least one Warm-up exercise first.');return;}const name=prompt('Name this Warm-up group','Warm-up group');if(!name?.trim())return;warmupTemplates=[{id:crypto.randomUUID(),name:name.trim(),rows:rows.map(r=>[...r])},...warmupTemplates].slice(0,50);persist('tp_warmup_templates',warmupTemplates);getState().warmupMode=`template:${warmupTemplates[0].id}`;cache();toast('Warm-up group saved and selected');render();return;}
      if(b.dataset.addExercise!==undefined)add(state.categories[Number(b.dataset.addExercise)]);
      if(b.dataset.library!==undefined)openLibrary(state.categories[Number(b.dataset.library)]);
      if(b.dataset.deleteSection!==undefined){const category=state.categories[Number(b.dataset.deleteSection)];if(state.rows.some(r=>r[3]===category)&&!confirm('Remove this section and its exercises from the session? Your library will be kept.'))return;state.rows=state.rows.filter(r=>r[3]!==category);state.categories=state.categories.filter(c=>c!==category);cache();render();}
    });
    $('rows').addEventListener('input',e=>{if(e.target.dataset.warmupDuration!==undefined){const state=getState();state.warmupMinutes=Math.max(0,Number(e.target.value)||0);cache();updateProgress?.();}});$('rows').addEventListener('change',e=>{if(e.target.dataset.warmupMode!==undefined){getState().warmupMode=e.target.value;cache();render();}});
    $('addRow').textContent='+ Add section';
    $('addRow').onclick=()=>{$('sectionName').value='';$('sectionDialog').showModal();$('sectionName').focus();};
    $('sectionForm').onsubmit=e=>{e.preventDefault();const name=$('sectionName').value.trim();if(!name)return;const state=getState();if(state.categories.some(c=>key(c)===key(name))){toast('This section already exists.');return;}state.categories.push(name);cache();render();$('sectionDialog').close();};
    $('cancelSection').onclick=()=>$('sectionDialog').close();
    let activeLibraryCategory='__all__';
    function openLibrary(category){
      rememberAll();cache();window.dispatchEvent(new Event('tp-exercise-library-opened'));activeLibraryCategory=category||'__all__';
      $('libraryTitle').textContent=category?`Exercise library · ${category}`:'Exercise library · all categories';
      $('libraryHelp').textContent=category?`Showing exercises from ${category}. Items added from this view stay in that section.`:'Search every category; each result shows the section it belongs to.';
      $('librarySearch').value='';renderLibrary();$('libraryDialog').showModal();
    }
    function renderLibrary(){const track=getState().track,category=activeLibraryCategory,search=key($('librarySearch').value);const items=combinedLibrary().filter(x=>x.track===track&&(category==='__all__'||key(x.category)===key(category))&&key(x.name+' '+x.notes+' '+x.category).includes(search)).sort((a,b)=>a.category.localeCompare(b.category)||a.name.localeCompare(b.name));
      $('libraryItems').innerHTML=items.length?items.map(x=>`<article class="library-item"><div class="library-item-main"><strong>${esc(x.name)}</strong><small>${esc(x.category)} · ${x.minutes} min${x.shared?' · Shared':''}</small></div><div class="library-item-actions"><button type="button" data-insert-exercise="${esc(x.id)}" aria-label="Add ${esc(x.name)} to the plan" title="Add to plan">Add</button>${x.shared?'':`<button type="button" class="library-remove" data-forget-exercise="${esc(x.id)}" aria-label="Remove ${esc(x.name)} from library" title="Remove from library">×</button>`}</div>${x.notes?.trim()?'<details class="library-notes"><summary>Details</summary><p>'+esc(x.notes)+'</p></details>':''}</article>`).join(''):'<p>No exercises match this search. Try a different term or category.</p>';}
    let pendingRowsRefresh=false;
    $('rows').addEventListener('focusout',()=>Promise.resolve().then(()=>{
      if(pendingRowsRefresh&&!$('rows').contains(document.activeElement)){pendingRowsRefresh=false;renderRows();}
    }));
    window.addEventListener('tp-shared-exercises-changed',()=>{
      const next=read('tp_shared_exercise_library_v1',[]);
      sharedLibrary=Array.isArray(next)?next.map(item=>({...item,category:categoryForTrack(item.category,item.track),shared:true})):[];
      if($('rows').contains(document.activeElement)){pendingRowsRefresh=true;updateSummary();}
      else renderRows();
      if($('libraryDialog')?.open)renderLibrary();
    });
    $('librarySearch').oninput=renderLibrary;$('closeLibrary').onclick=()=>$('libraryDialog').close();
    $('libraryItems').onclick=e=>{const b=e.target.closest('button');if(!b)return;const id=b.dataset.insertExercise||b.dataset.forgetExercise;const item=combinedLibrary().find(x=>x.id===id);if(!item)return;
      if(b.dataset.insertExercise){const state=getState();if(!state.categories.includes(item.category))state.categories.push(item.category);state.rows.push([item.name,item.minutes,item.notes,item.category,item.id]);cache();render();toast('Exercise added to '+item.category);}
      else if(confirm('Remove this exercise from the library? It will remain in saved plans.')){library=library.filter(x=>x.id!==id);persist('tp_exercise_library_v1',library);renderLibrary();render();}
    };
    $('openLibrary').onclick=()=>openLibrary();
    return {renderRows,remember,rememberAll,updateSummary,isBuiltInExercise};
  }
  window.PlannerSections={normalize,attach};
})();
