// Self-contained simulation from the approved HTML; all events scoped to this component.
export function mountCoParentDemo(root) {
  const abort = new AbortController();
  const listen = (target, type, listener) => target.addEventListener(type, listener, {signal:abort.signal});

'use strict';
const $=(sel)=>root.querySelector(sel), $$=(sel)=>[...root.querySelectorAll(sel)];
const sources={
  onboard:{src:'/co-parent-ai/artifact-29d075ab1ecc.jpg',title:'Flexible onboarding',caption:'Original exported design: voice, writing and guided questions are alternative entry points for setting up a first draft.'},
  inbox:{src:'/co-parent-ai/artifact-63b84288f7a7.jpg',title:'Decision Inbox',caption:'Original exported design: a batched flow with approve, adjust and delegate actions. This portfolio simulation adapts the meal to tonight so its choice can carry into Plan B, and introduces a proposed pantry-correction interaction.'},
  plan:{src:'/co-parent-ai/artifact-05d08dd07883.jpg',title:'Plan B',caption:'Original exported design: dark mode and alternative actions when the day changes. The interactive reconstruction adds explicit confirmation and protects important commitments.'},
  social1:{src:'/co-parent-ai/artifact-337bf4767b0f.jpg',title:'Visual direction',caption:'Original visual-system exploration, recovered through the earlier portfolio PDF.'},
  social2:{src:'/co-parent-ai/artifact-433eea68d8cb.jpg',title:'UI components',caption:'Original component exploration for normal, Presence Mode and Plan B states.'}
};
const copy={
 morning:{index:'07:00 AM · DECISION INBOX',title:'A morning with fewer decisions.',desc:'Review a dinner suggestion instead of planning from scratch. Approve it, adjust it, or check what happens when the app has the wrong pantry information.',reason:'Reduce mental effort without removing human judgment.',evidence:'The three exploratory interviews surfaced recurring decision fatigue. I designed batched decisions; the pantry correction is a proposed AI-recovery refinement.',artifact:'inbox',artifactLabel:'View original design',note:'AI proposes.<br>You decide.',time:'7:00'},
 plan:{index:'04:00 PM · PLAN B',title:'A good plan knows life will happen.',desc:'A meeting runs late. The app carries forward the morning’s dinner choice and offers a simpler evening. Review what to keep, simplify or postpone.',reason:'Flexibility matters more than a perfect schedule.',evidence:'Participants wanted plans that could bend. I designed Plan B as a dedicated state; this refinement protects commitments and requires confirmation of consequential changes.',artifact:'plan',artifactLabel:'View original design',note:'Recovery,<br>not failure.',time:'4:00'},
 presence:{index:'06:30 PM · PRESENCE MODE',title:'The best interaction might be no interaction.',desc:'Activate Presence Mode to hold routine decisions, leaving urgent alerts available. Return when you are ready. The day belongs to you.',reason:'Designing for presence, not engagement.',evidence:'Parents described logistics pulling attention away from their children. I translated that insight into a deliberate product state that supports disengagement.',artifact:'social2',artifactLabel:'View original component study',note:'A moment<br>that belongs to you.',time:'6:30'}
};
const initial=()=>({moment:'morning',meal:'Chicken stir fry',morningState:'idle',pantryCorrected:false,assumptionOpen:false,planDraft:{dinner:'Simplify',activity:'Keep',groceries:'Postpone'},planState:'editing',presence:false,presenceVisited:false});
let app=initial();
function announce(message){$('#coparent-screen-announcement').textContent=message}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]))}
function dinnerInPlan(){
  return app.morningState==='approved'?app.meal:'Pasta and vegetables';
}
function renderMorning(){
 const state=app.morningState;
 const resolved=['approved','delegated'].includes(state);
 const choices=app.pantryCorrected?['Pasta and vegetables','Freezer meal']:['Chicken stir fry','Pasta and vegetables','Freezer meal'];
 let body='';
 if(state==='approved') body='<div class="success" role="status"><b>Meal decision saved.</b><br>'+escapeHTML(app.meal)+' is on today’s simulated plan.</div><button class="plain full" data-action="undo-morning">Undo decision</button>';
 else if(state==='delegated') body='<div class="success" role="status"><b>Handoff draft saved.</b><br>Awaiting a response. No message has been sent.</div><button class="plain full" data-action="undo-morning">Undo decision</button>';
 else if(state==='adjust'){
  body='<div class="choice-list" role="group" aria-label="Choose a different dinner">'+choices.map(v=>'<button aria-pressed="'+(app.meal===v)+'" data-action="meal-choice" data-value="'+v+'">'+v+'</button>').join('')+'</div><div class="phone-actions"><button data-action="undo-morning">Back</button><button class="primary" data-action="approve">Confirm choice</button></div>';
 } else if(state==='delegate'){
  body='<div class="suggestion"><div class="mini-label">Message preview</div>Could you take the lead on dinner tonight? I have '+escapeHTML(app.meal.toLowerCase())+' suggested. Let me know if that works.</div><p class="muted">Demo only. This does not contact anyone.</p><div class="phone-actions"><button data-action="undo-morning">Back</button><button class="primary" data-action="save-delegate">Save draft</button></div>';
 } else {
  body='<div class="suggestion"><div class="mini-label">Suggested meal</div><b>'+escapeHTML(app.meal)+'</b><br><span class="muted">'+(app.pantryCorrected?'Revised using your correction.':'Based on a sample pantry record.')+'</span></div>'
  +'<div class="phone-actions"><button class="primary" data-action="approve">Approve</button><button data-action="adjust">Adjust</button><button data-action="delegate">Delegate</button></div>'
  +(app.pantryCorrected?'<div class="correction-note" role="status"><b>Pantry corrected.</b> Chicken removed from the sample record. The new suggestion still needs your approval.</div>':'<button class="why-button" aria-expanded="'+app.assumptionOpen+'" data-action="toggle-assumption">Why this suggestion? <span aria-hidden="true">'+(app.assumptionOpen?'−':'+')+'</span></button>'
   +(app.assumptionOpen?'<div class="assumption"><b>Assumption: chicken is in the pantry.</b><p>The sample inventory was last updated yesterday and could be wrong.</p><button class="full" data-action="correct-pantry">Actually, we’re out of chicken</button><span class="micro">Illustrative error-recovery refinement.</span></div>':''));
 }
 return '<div class="phone-head"><div><h3>Decision Inbox</h3><p class="muted">Morning batch · '+(resolved?'2 items remaining':'3 items')+'</p></div></div><div class="phone-card"><div class="mini-label">'+(resolved?'1 of 3 reviewed':'Decision 1 of 3 · Meal')+'</div><h4 class="serif">'+(state==='approved'?'Dinner is planned.':state==='delegated'?'Handoff draft ready.':'What’s for dinner tonight?')+'</h4>'+body+'</div><div class="upnext"><span class="mini-label">Up next · illustrative</span><div class="upnext-row"><span>Appointment checkup</span><span>Needs review</span></div><div class="upnext-row"><span>Weekend activity</span><span>Later</span></div></div>';
}
const planItems=[{key:'dinner',label:'Dinner',desc:()=>dinnerInPlan()+' · 6:00 pm',opts:['Keep','Simplify']},{key:'activity',label:'Playdate',desc:()=> 'Afternoon activity',opts:['Keep','Reschedule']},{key:'groceries',label:'Grocery run',desc:()=> 'Weekly shop',opts:['Keep','Postpone']}];
function planResult(key,choice){
 if(key==='dinner')return choice==='Keep'?'Keep '+dinnerInPlan().toLowerCase():'Use a low-effort freezer meal';
 if(key==='activity')return choice==='Keep'?'Keep playdate':'Prepare a rescheduling draft; do not send';
 return choice==='Keep'?'Keep grocery run':'Move the routine grocery run to later';
}
function renderPlan(){
 let content='<div class="phone-head"><div><span class="mini-label">Plan B</span><h3>What can we simplify today?</h3><p class="muted">'+(app.morningState==='approved'?'Includes the dinner you approved this morning.':'Choose what changes in the sample plan.')+'</p></div></div>';
 if(app.planState==='applied') return content+'<div class="success" role="status"><b>Revised plan saved.</b><br>Changes are local to this demo. No messages or appointments were changed externally.</div><div class="phone-card">'+planItems.map(i=>'<p>'+escapeHTML(planResult(i.key,app.planDraft[i.key]))+'</p>').join('')+'<p>Important appointments: unchanged.</p></div><button class="plain full" data-action="undo-plan">Undo revised plan</button>';
 if(app.planState==='review') return content+'<div class="phone-card"><span class="mini-label">Review proposed changes</span>'+planItems.map(i=>'<p><b>'+i.label+'</b><br>'+escapeHTML(planResult(i.key,app.planDraft[i.key]))+'</p>').join('')+'<div class="suggestion">Important appointments remain unchanged.</div></div><div class="phone-actions"><button data-action="edit-plan">Edit choices</button><button class="primary" data-action="apply-plan">Confirm plan</button></div><p class="muted">No external action will be taken.</p>';
 return content+planItems.map(i=>'<div class="phone-card plan-card"><div><span class="mini-label">'+i.label+'</span><p>'+escapeHTML(i.desc())+'</p></div><div class="phone-actions" role="group" aria-label="'+i.label+' options">'+i.opts.map(o=>'<button data-action="plan-choice" data-key="'+i.key+'" data-value="'+o+'" aria-pressed="'+(app.planDraft[i.key]===o)+'">'+o+'</button>').join('')+'</div></div>').join('')+'<p class="muted">Important appointments stay as they are.</p><button class="primary full" data-action="review-plan">Review revised day</button>';
}
function renderPresence(){
 return '<div class="presence"><span class="mini-label">Presence Mode</span><div class="sunmark" aria-hidden="true">○</div><h3>'+(app.presence?'This moment is yours.':'Go be with them.')+'</h3><p class="muted">'+(app.presence?'Routine decisions are held until you return. Urgent alerts remain available in this simulation.':'Hold routine decisions and choose when to return to your day.')+'</p>'+(app.planState==='applied'?'<p class="muted">Your revised evening plan is saved.</p>':'')+'<div class="suggestion">'+(app.presence?'Routine notifications: paused<br>Urgent alerts: available':'Routine notifications: on<br>Urgent alerts: available')+'</div><button class="primary full" data-action="toggle-presence">'+(app.presence?'I’m back':'Activate Presence Mode')+'</button></div>';
}
function updateDemoStatus(){
 const done=app.morningState==='approved'||app.morningState==='delegated';
 const text=app.moment==='morning'?(done?'Morning decision reviewed. Continue to see how Plan B adapts.':'Try a decision, or explore what happens when the AI is wrong.'):app.moment==='plan'?(app.planState==='applied'?'Revised evening saved. Move on to Presence Mode.':'Review your evening before applying changes.'):(app.presence?'Presence Mode is active. This moment is yours.':app.presenceVisited?'Presence Mode ended. Revisit any moment or reset.':'Activate Presence Mode to pause routine decisions.');
 $('#coparent-demo-status').textContent=text;
 $('#coparent-next-scene').textContent=app.moment==='morning'?'Next: 4:00 pm':app.moment==='plan'?'Next: 6:30 pm':'Return to morning';
}
function renderPhone(focusKey=null){
 const phone=$('#coparent-phone'),container=$('#coparent-phone-content');
 phone.classList.toggle('dark',app.moment==='plan');

 if(app.moment==='morning')container.innerHTML=renderMorning();
 if(app.moment==='plan')container.innerHTML=renderPlan();
 if(app.moment==='presence')container.innerHTML=renderPresence();
 updateDemoStatus();
 if(focusKey){const selector=focusKey.key?'[data-action="'+focusKey.action+'"][data-key="'+focusKey.key+'"][data-value="'+focusKey.value+'"]':focusKey.value?'[data-action="'+focusKey.action+'"][data-value="'+focusKey.value+'"]':'[data-action="'+focusKey.action+'"]'; let focus=container.querySelector(selector); if(!focus)focus=container.querySelector('button');focus?.focus({preventScroll:true})}
}
function switchMoment(moment,doAnnounce=true){
 app.moment=moment;const s=copy[moment];$('#coparent-stage').dataset.stage=moment;
 $$('.moment').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.moment===moment)));
 $('#coparent-scene-index').textContent=s.index;$('#coparent-scene-title').textContent=s.title;$('#coparent-scene-desc').textContent=s.desc;$('#coparent-scene-reason').textContent=s.reason;$('#coparent-scene-evidence').textContent=s.evidence;$('#coparent-original-button').dataset.artifact=s.artifact;$('#coparent-original-button').textContent=s.artifactLabel;$('#coparent-device-note').innerHTML=s.note;$('#coparent-phone-time').textContent=s.time;renderPhone();
 if(doAnnounce)announce('Now showing '+s.index);
}
$$('[data-moment]').forEach(b=>listen(b,'click',()=>switchMoment(b.dataset.moment)));
listen($('#coparent-next-scene'),'click',()=>{const next=app.moment==='morning'?'plan':app.moment==='plan'?'presence':'morning';switchMoment(next);const focus=$('.moment[data-moment='+next+']');focus.focus({preventScroll:true});$('#coparent-experience').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})});
listen($('#coparent-phone-content'),'click',e=>{
 const b=e.target.closest('[data-action]');if(!b)return;
 const a=b.dataset.action;let focus={action:a,key:b.dataset.key,value:b.dataset.value},msg='';
 if(a==='approve'){app.morningState='approved';app.planState='editing';focus={action:'undo-morning'};msg='Meal decision saved. It will carry forward to Plan B.'}
 else if(a==='toggle-assumption'){app.assumptionOpen=!app.assumptionOpen;msg=app.assumptionOpen?'The suggested meal depends on a possibly outdated pantry record.':'Suggestion details closed.'}
 else if(a==='correct-pantry'){app.pantryCorrected=true;app.assumptionOpen=false;app.meal='Pasta and vegetables';app.planState='editing';focus={action:'approve'};msg='Pantry corrected. Review and approve the new meal suggestion.'}
 else if(a==='adjust'){app.morningState='adjust';focus={action:'meal-choice',value:app.meal};msg='Choose a different meal.'}
 else if(a==='delegate'){app.morningState='delegate';focus={action:'save-delegate'};msg='Review a sample message draft.'}
 else if(a==='save-delegate'){app.morningState='delegated';app.planState='editing';focus={action:'undo-morning'};msg='Draft saved, no message sent.'}
 else if(a==='undo-morning'){app.morningState='idle';app.planState='editing';focus={action:'approve'};msg='Decision reset.'}
 else if(a==='meal-choice'){app.meal=b.dataset.value;msg=app.meal+' selected.'}
 else if(a==='plan-choice'){app.planDraft[b.dataset.key]=b.dataset.value;msg=b.dataset.key+' changed to '+b.dataset.value+'.'}
 else if(a==='review-plan'){app.planState='review';focus={action:'apply-plan'};msg='Review proposed plan before applying.'}
 else if(a==='edit-plan'||a==='undo-plan'){app.planState='editing';focus={action:'review-plan'};msg='Plan is editable.'}
 else if(a==='apply-plan'){app.planState='applied';focus={action:'undo-plan'};msg='Revised plan saved in demo.'}
 else if(a==='toggle-presence'){app.presence=!app.presence;app.presenceVisited=true;msg=app.presence?'Presence Mode active.':'Presence Mode ended.'}
 renderPhone(focus);announce(msg);
});
listen($('#coparent-reset-demo'),'click',()=>{app=initial();switchMoment('morning',false);announce('All scenario choices reset.');$('.moment[data-moment=morning]').focus({preventScroll:true})});
const mapData={
 home:{title:'Home Feed — review, not rebuild',items:['AI-generated day draft and quick adjustments','Implied tasks and upcoming reminders','My Time: protected personal block','Direct access to Presence Mode and Plan B']},
 inbox:{title:'Decision Inbox — batch the thinking',items:['Morning and evening routine review','Approve, adjust or delegate','Preview external messages before sending','Surface pending decisions and handoffs']},
 manage:{title:'Management Hub — tools when needed',items:['Kitchen Executive: inventory-aware meal suggestions','Pantry entry by photo, barcode or quick add','Predictive Scheduling: event preparation and conflicts','Shared household and personal views']},
 presence:{title:'Presence Mode — a global state',items:['Hold incoming routine decisions','Silence nonurgent interruptions','Retain a way to access urgent information','Return to a batched review']},
 plan:{title:'Plan B — a global recovery state',items:['Offer low-effort alternatives when plans change','Review what to keep, simplify or postpone','Proposed refinement: keep important appointments intact','Require approval for consequential changes']}
};
function renderMap(key){let data=mapData[key];$$('[data-map]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.map===key)));$('#coparent-map-panel').innerHTML='<h3>'+data.title+'</h3><ul>'+data.items.map(x=>'<li>'+x+'</li>').join('')+'</ul>'}
$$('[data-map]').forEach(b=>listen(b,'click',()=>renderMap(b.dataset.map)));
const dialog=$('#coparent-artifact-dialog');let lastArtifactButton=null;
listen(root,'click',e=>{const b=e.target.closest('[data-artifact]');if(!b)return;const item=sources[b.dataset.artifact];if(!item)return;lastArtifactButton=b;$('#coparent-artifact-title').textContent=item.title;$('#coparent-artifact-image').src=item.src;$('#coparent-artifact-image').alt=item.title;$('#coparent-artifact-caption').textContent=item.caption;dialog.showModal();$('#coparent-close-dialog').focus()});
listen($('#coparent-close-dialog'),'click',()=>dialog.close());listen(dialog,'click',e=>{if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close()}});listen(dialog,'close',()=>lastArtifactButton?.focus({preventScroll:true}));
switchMoment('morning',false);renderMap('home')

  return () => {
    abort.abort();
    if (dialog.open) dialog.close();
  };
}
