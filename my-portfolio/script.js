gsap.registerPlugin(ScrollTrigger);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ============ LOADER ============ */
const loaderTC = document.getElementById('loaderTC');
const loaderBar = document.getElementById('loaderBar');
let frame=0;
const tcInterval = setInterval(()=>{
  frame+=3;
  const f = frame%24, s=Math.floor(frame/24)%60, m=Math.floor(frame/1440);
  loaderTC.textContent = `00:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}:${String(f).padStart(2,'0')}`;
},16);
gsap.to(loaderBar,{width:'100%',duration:reduceMotion?0.1:2.2,ease:'power2.inOut',onComplete:()=>{
  clearInterval(tcInterval);
  gsap.to('#loader',{autoAlpha:0,duration:.6,delay:.15,onComplete:()=>{
    document.getElementById('loader').style.display='none';
    playIntro();
  }});
}});

/* ============ CUSTOM CURSOR ============ */
const dot = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');
let mx=0,my=0,rx=0,ry=0;
window.addEventListener('mousemove', e=>{mx=e.clientX;my=e.clientY; dot.style.left=mx+'px'; dot.style.top=my+'px';});
gsap.ticker.add(()=>{ rx+=(mx-rx)*0.16; ry+=(my-ry)*0.16; ring.style.left=rx+'px'; ring.style.top=ry+'px'; });
document.querySelectorAll('a,button,.film-card,.reel-card,.tab-btn,.proc-step').forEach(el=>{
  el.addEventListener('mouseenter',()=>ring.classList.add('hover'));
  el.addEventListener('mouseleave',()=>ring.classList.remove('hover'));
});

/* ============ MAGNETIC BUTTON ============ */
const magBtn = document.getElementById('magneticCTA');
magBtn.addEventListener('mousemove', e=>{
  const r = magBtn.getBoundingClientRect();
  const x = e.clientX - r.left - r.width/2;
  const y = e.clientY - r.top - r.height/2;
  gsap.to(magBtn,{x:x*0.35,y:y*0.35,duration:.3});
});
magBtn.addEventListener('mouseleave', ()=>gsap.to(magBtn,{x:0,y:0,duration:.4,ease:'elastic.out(1,0.4)'}));

/* ============ SOUND TOGGLE ============ */
const soundBtn = document.getElementById('soundToggle');
const soundLabel = document.getElementById('soundLabel');
let soundOn = true;
soundBtn.addEventListener('click', ()=>{
  soundOn = !soundOn;
  soundBtn.classList.toggle('muted',!soundOn);
  soundLabel.textContent = soundOn ? 'SOUND ON' : 'SOUND OFF';
  // Hook up: document.getElementById('ambient').muted = !soundOn;
});

/* ============ HERO INTRO ============ */
function playIntro(){
  const tl = gsap.timeline();
  tl.to('.hero-title .line span', {y:'0%', duration:1, stagger:0.12, ease:'power4.out'})
    .from('.role-cycle', {autoAlpha:0, y:10, duration:.6}, '-=0.3')
    .from('.scroll-cue', {autoAlpha:0, duration:.6}, '-=0.4');
}
const roles = ['Directing Documentaries','Producing Campaigns','Editing for the Feed','Grading for the Screen'];
let ri=0;
setInterval(()=>{
  const el = document.getElementById('roleText');
  gsap.to(el,{yPercent:-100,opacity:0,duration:.4,onComplete:()=>{
    ri=(ri+1)%roles.length; el.textContent=roles[ri];
    gsap.fromTo(el,{yPercent:100,opacity:0},{yPercent:0,opacity:1,duration:.4});
  }});
},2800);

/* ============ SCROLL TIMECODE + LETTERBOX SHRINK ============ */
gsap.to(['#barTop','#barBottom'], {
  height:'0vh', ease:'none',
  scrollTrigger:{ trigger:'#hero', start:'top top', end:'bottom top', scrub:true }
});
ScrollTrigger.create({
  trigger: document.body, start:0, end:'max', onUpdate: self=>{
    const total = 5400;
    const f = Math.floor(self.progress*total);
    const ff=f%24, ss=Math.floor(f/24)%60, mm=Math.floor(f/1440);
    document.getElementById('scrollTC').textContent = `00:${String(mm).padStart(2,'0')}:${String(ss).padStart(2,'0')}:${String(ff).padStart(2,'0')}`;
  }
});

/* ============ ABOUT: TIMELINE + STATS ============ */
const timelineData = [
  {y:'2018', t:'Film Degree', d:'Graduated with a focus on documentary directing and cinematography.'},
  {y:'2019', t:'First Short Film', d:'Wrote, shot and edited an independent short screened at 3 regional festivals.'},
  {y:'2021', t:'Freelance DP & Editor', d:'Shot commercial and documentary work for local brands and nonprofits.'},
  {y:'2023', t:'Social Media Coordinator', d:'Took ownership of content strategy, production and performance analytics for a growing brand.'},
  {y:'2026', t:'Bridging Both Worlds', d:'Directing brand films and running the campaigns that put them in front of the right audience.'},
];
const tlEl = document.getElementById('timeline');
timelineData.forEach(item=>{
  const div = document.createElement('div');
  div.className='tl-item';
  div.innerHTML = `<div class="tl-year mono">${item.y}</div><div class="tl-body"><h3>${item.t}</h3><p>${item.d}</p></div>`;
  tlEl.appendChild(div);
});
gsap.utils.toArray('.tl-item').forEach(item=>{
  gsap.to(item,{opacity:1,y:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:item,start:'top 88%'}});
});

const aboutStats = [
  {n:6, s:'', l:'Years Behind The Camera'},
  {n:40, s:'+', l:'Campaigns Produced'},
  {n:18, s:'', l:'Brand Clients'},
  {n:2400, s:'+', l:'Hours Edited'},
];
const statsEl = document.getElementById('aboutStats');
aboutStats.forEach(s=>{
  const div = document.createElement('div');
  div.className='stat-box';
  div.innerHTML = `<div class="num" data-target="${s.n}">0${s.s}</div><div class="lbl">${s.l}</div>`;
  statsEl.appendChild(div);
});
function animateCounter(el){
  const target = +el.dataset.target;
  const suffix = el.textContent.replace(/[0-9]/g,'');
  let obj={v:0};
  gsap.to(obj,{v:target,duration:1.6,ease:'power2.out',onUpdate:()=>{el.textContent=Math.floor(obj.v)+suffix;}});
}
document.querySelectorAll('.stat-box .num, .dash-cell .num').forEach(el=>{
  ScrollTrigger.create({trigger:el,start:'top 90%',once:true,onEnter:()=>animateCounter(el)});
});

/* ============ FILM GRID ============ */
const filmData = [
  {cat:'Documentary',title:'Concrete Roots',grad:'linear-gradient(135deg,#2b241c,#181a16)',role:'Director / DP / Editor',equip:'Sony FX3, DJI RS3, Rode NTG5',awards:'Best Short Doc — Regional Fest \'23'},
  {cat:'Narrative Short',title:'Low Tide',grad:'linear-gradient(135deg,#141b26,#1a1414)',role:'Cinematographer / Colorist',equip:'ARRI Alexa Mini, Zeiss Supremes',awards:'Official Selection — Indie Shorts \'22'},
  {cat:'Commercial',title:'Northbound Coffee',grad:'linear-gradient(135deg,#241a12,#1a1a12)',role:'Director / Editor',equip:'Sony FX3, Aputure 300D II',awards:''},
  {cat:'Documentary',title:'After The Line Shift',grad:'linear-gradient(135deg,#1c2420,#121414)',role:'Director / Sound',equip:'Canon C70, Sennheiser MKH416',awards:'Audience Award — City Doc Nights'},
  {cat:'Brand Film',title:'Made By Hand',grad:'linear-gradient(135deg,#221822,#141220)',role:'DP / Editor / Colorist',equip:'Sony FX3, DJI Ronin 4D',awards:''},
  {cat:'Narrative Short',title:'Between Stations',grad:'linear-gradient(135deg,#1a1e26,#161616)',role:'Writer / Director',equip:'ARRI Amira, Cooke S4 Primes',awards:'Finalist — National Student Film Awards'},
];
const filmGrid = document.getElementById('filmGrid');
filmData.forEach((f,i)=>{
  const card = document.createElement('div');
  card.className='film-card';
  card.innerHTML = `<div class="thumb" style="background:${f.grad}"></div>
    <div class="play mono">▶ PREVIEW</div>
    <div class="info"><div class="cat">${f.cat}</div><h3>${f.title}</h3></div>`;
  card.addEventListener('click',()=>openFilmModal(f));
  filmGrid.appendChild(card);
});
function openFilmModal(f){
  document.getElementById('modalContent').innerHTML = `
    <span class="eyebrow">${f.cat.toUpperCase()}</span>
    <h2>${f.title}</h2>
    <div style="aspect-ratio:16/9;background:${f.grad};display:flex;align-items:center;justify-content:center;font-family:var(--mono);color:var(--slate);font-size:12px;letter-spacing:2px;">[ TRAILER EMBED — REPLACE WITH VIMEO/YOUTUBE PLAYER ]</div>
    <div class="modal-grid">
      <div class="modal-block"><h4>Role</h4><p>${f.role}</p></div>
      <div class="modal-block"><h4>Equipment</h4><p>${f.equip}</p></div>
      <div class="modal-block"><h4>Awards</h4><p>${f.awards||'—'}</p></div>
      <div class="modal-block"><h4>Behind the scenes</h4><p>Add BTS stills / gallery here.</p></div>
    </div>`;
  document.getElementById('modal').classList.add('open');
}

/* ============ REFRAME TRANSITION ============ */
gsap.to('.rf-left',{width:'42%',ease:'none',scrollTrigger:{trigger:'#reframe',start:'top top',end:'bottom bottom',scrub:true}});
gsap.to('.rf-right',{width:'42%',ease:'none',scrollTrigger:{trigger:'#reframe',start:'top top',end:'bottom bottom',scrub:true}});
gsap.to('#formatLabel',{
  scrollTrigger:{trigger:'#reframe',start:'top center',end:'bottom center',scrub:true,
    onUpdate:self=>{
      document.getElementById('formatLabel').textContent = self.progress>0.5 ? '9:16 — REEL' : '2.39:1 — FEATURE';
      document.getElementById('ratioTag').textContent = self.progress>0.5 ? '9 : 16' : '2.39 : 1';
    }}
});

/* ============ SOCIAL GRID ============ */
const socialData = [
  {plat:'Instagram Reels',title:'Launch Week',before:'2.1K',after:'184K',metric:'Reach',grad:'linear-gradient(160deg,#241a12,#1a2420)'},
  {plat:'TikTok',title:'Behind the Roast',before:'0.4K',after:'92K',metric:'Views',grad:'linear-gradient(160deg,#1a1420,#12181e)'},
  {plat:'Instagram Reels',title:'Founder Series',before:'3.2%',after:'11.4%',metric:'Engagement',grad:'linear-gradient(160deg,#1e1a12,#141c1a)'},
  {plat:'TikTok',title:'Product Drop',before:'1.8K',after:'256K',metric:'Views',grad:'linear-gradient(160deg,#12181e,#1c1216)'},
];
const socialGrid = document.getElementById('socialGrid');
socialData.forEach(s=>{
  const card = document.createElement('div');
  card.className='reel-card';
  card.innerHTML = `<div class="thumb" style="background:${s.grad}"></div>
    <div class="meta"><div class="plat">${s.plat}</div><h3>${s.title}</h3>
    <div class="lift">${s.before} → <b>${s.after}</b> ${s.metric}</div></div>`;
  card.addEventListener('click',()=>openSocialModal(s));
  socialGrid.appendChild(card);
});
function openSocialModal(s){
  document.getElementById('modalContent').innerHTML = `
    <span class="eyebrow">${s.plat.toUpperCase()}</span>
    <h2>${s.title}</h2>
    <div class="modal-grid">
      <div class="modal-block"><h4>Objective</h4><p>Grow qualified reach ahead of launch without paid spend.</p></div>
      <div class="modal-block"><h4>Strategy</h4><p>Native-format hooks in the first 1.5s, native captions, posting cadence tied to platform peak windows.</p></div>
      <div class="modal-block"><h4>Content Creation</h4><p>Shot vertical-first on location, storyboarded around a 3-beat hook/payoff/CTA structure.</p></div>
      <div class="modal-block"><h4>Production</h4><p>Single-op shoot, gimbal + shotgun mic, natural light with a bounce.</p></div>
      <div class="modal-block"><h4>Editing</h4><p>Cut for retention: sub-1s shot changes in the first 3 seconds, captions burned in.</p></div>
      <div class="modal-block"><h4>Analytics</h4><p>Tracked watch-through rate, saves and shares as leading indicators over likes.</p></div>
    </div>
    <div class="tag-row"><span class="tag">Reels</span><span class="tag">TikTok</span><span class="tag">Organic</span></div>
    <div class="ba-slider">
      <div class="before mono">BEFORE — ${s.before} ${s.metric}</div>
      <div class="after mono" id="afterPane">AFTER — ${s.after} ${s.metric}</div>
    </div>
    <input type="range" class="ba-range" min="0" max="100" value="50" id="baRange">`;
  document.getElementById('modal').classList.add('open');
  document.getElementById('baRange').addEventListener('input', e=>{
    document.getElementById('afterPane').style.clipPath = `inset(0 ${100-e.target.value}% 0 0)`;
  });
}

document.getElementById('modalClose').addEventListener('click', ()=>document.getElementById('modal').classList.remove('open'));
document.getElementById('modal').addEventListener('click', e=>{ if(e.target.id==='modal') e.currentTarget.classList.remove('open'); });

/* ============ DASHBOARD ============ */
const dashData = [
  {n:14200000, s:'', l:'Total Views'},
  {n:6800000, s:'', l:'Total Reach'},
  {n:8.4, s:'%', l:'Avg. Engagement'},
  {n:40, s:'+', l:'Campaigns Produced'},
  {n:18, s:'', l:'Clients'},
  {n:2400, s:'+', l:'Hours Edited'},
];
const dashGrid = document.getElementById('dashGrid');
dashData.forEach(d=>{
  const div = document.createElement('div');
  div.className='dash-cell';
  const display = d.n>=1000000 ? (d.n/1000000).toFixed(1)+'M' : d.n;
  div.innerHTML = `<div class="num" data-target="${d.n}" data-format="${d.n>=1000000?'M':'raw'}">0${d.s}</div><div class="lbl">${d.l}</div>`;
  div.querySelector('.num').dataset.suffix = d.s;
  div.querySelector('.num').dataset.rawTarget = d.n;
  dashGrid.appendChild(div);
});
document.querySelectorAll('.dash-cell .num').forEach(el=>{
  ScrollTrigger.create({trigger:el,start:'top 90%',once:true,onEnter:()=>{
    const target = +el.dataset.rawTarget;
    const suffix = el.dataset.suffix;
    const isM = el.dataset.format==='M';
    let obj={v:0};
    gsap.to(obj,{v:target,duration:2,ease:'power2.out',onUpdate:()=>{
      el.textContent = (isM ? (obj.v/1000000).toFixed(1)+'M' : Math.floor(obj.v)) + suffix;
    }});
  }});
});

/* ============ PLAYGROUND ============ */
const pgTabs = [
  {id:'rigs', label:'Camera Rigs', items:[
    {ic:'▣',t:'Sony FX3',d:'Primary run-and-gun body for docs and social.'},
    {ic:'▣',t:'DJI RS3 Gimbal',d:'Stabilized moves for walk-and-talks.'},
    {ic:'▣',t:'ARRI Alexa Mini',d:'Narrative and brand film work.'}]},
  {id:'lighting', label:'Lighting', items:[
    {ic:'✺',t:'Aputure 300D II',d:'Key light, bounced or bare for hard edges.'},
    {ic:'✺',t:'Practicals',d:'Motivated sources for a lived-in look.'},
    {ic:'✺',t:'Reflector / Bounce',d:'Fill for run-and-gun natural light setups.'}]},
  {id:'story', label:'Storyboards', items:null},
  {id:'mood', label:'Moodboards', items:[
    {ic:'◧',t:'Reference Stills',d:'Color and framing references pulled pre-shoot.'},
    {ic:'◧',t:'Palette Swatches',d:'Locked grade direction before day one.'},
    {ic:'◧',t:'Typography Refs',d:'On-screen caption style guides for social cuts.'}]},
  {id:'grade', label:'Color Grade', items:'grade'},
];
const tabsEl = document.getElementById('pgTabs');
const panelsEl = document.getElementById('pgPanels');
pgTabs.forEach((tab,i)=>{
  const btn = document.createElement('button');
  btn.className='tab-btn'+(i===0?' active':'');
  btn.textContent = tab.label;
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p=>p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('panel-'+tab.id).classList.add('active');
  });
  tabsEl.appendChild(btn);

  const panel = document.createElement('div');
  panel.className='tab-panel'+(i===0?' active':'');
  panel.id='panel-'+tab.id;
  if(tab.items===null){
    panel.innerHTML = `<div class="storyboard-strip">${Array.from({length:6}).map((_,n)=>`<div class="sb-frame">SCENE ${n+1}<br>SHOT ${String.fromCharCode(65+n)}</div>`).join('')}</div>`;
  } else if(tab.items==='grade'){
    panel.innerHTML = `<div class="ba-slider" style="max-width:640px;">
      <div class="before mono">RAW LOG FOOTAGE</div>
      <div class="after mono" id="gradeAfter">GRADED — TEAL &amp; AMBER LUT</div>
    </div>
    <input type="range" class="ba-range" style="max-width:640px;" min="0" max="100" value="50" id="gradeRange">`;
  } else {
    panel.innerHTML = `<div class="pg-grid">${tab.items.map(it=>`<div class="pg-item"><div class="ic">${it.ic}</div><h4>${it.t}</h4><p>${it.d}</p></div>`).join('')}</div>`;
  }
  panelsEl.appendChild(panel);
});
setTimeout(()=>{
  const gr = document.getElementById('gradeRange');
  if(gr) gr.addEventListener('input', e=>{
    document.getElementById('gradeAfter').style.clipPath = `inset(0 ${100-e.target.value}% 0 0)`;
  });
},50);

/* ============ PROCESS PIPELINE ============ */
const steps = [
  {t:'Idea', d:'A concept rooted in the brand or story worth telling.'},
  {t:'Script', d:'Structure, beats and key lines locked before day one.'},
  {t:'Storyboard', d:'Every shot planned so the shoot day has no surprises.'},
  {t:'Shoot', d:'Production day — camera, light and sound working as one.'},
  {t:'Edit', d:'Pace, rhythm and story built in the timeline.'},
  {t:'Color Grade', d:'Mood locked in with a consistent, intentional palette.'},
  {t:'Delivery', d:'Exported and formatted for every platform it needs to live on.'},
];
const pipelineEl = document.getElementById('pipeline');
steps.forEach((s,i)=>{
  const div = document.createElement('div');
  div.className='proc-step';
  div.innerHTML = `<h3><span class="idx mono">0${i+1}</span> ${s.t}</h3><p>${s.d}</p>`;
  div.addEventListener('mouseenter',()=>div.classList.add('active'));
  div.addEventListener('mouseleave',()=>div.classList.remove('active'));
  pipelineEl.appendChild(div);
});
gsap.to('#pipelineFill',{height:'100%',ease:'none',scrollTrigger:{trigger:'#process',start:'top 60%',end:'bottom 80%',scrub:true}});
gsap.utils.toArray('.proc-step').forEach(step=>{
  ScrollTrigger.create({trigger:step,start:'top 60%',end:'bottom 60%',onEnter:()=>step.classList.add('active'),onLeaveBack:()=>step.classList.remove('active')});
});
