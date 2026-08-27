import {useEffect,useMemo,useState} from 'react';
import {starterIdeas,starterTasks} from './data';

const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))||fallback}catch{return fallback}};
const Icon=({children})=><span className="icon" aria-hidden="true">{children}</span>;

export default function App(){
 const [tasks,setTasks]=useState(()=>read('lp-tasks',starterTasks));
 const [ideas,setIdeas]=useState(()=>read('lp-ideas',starterIdeas));
 const [name,setName]=useState(()=>localStorage.getItem('lp-launch')||'Quietly Powerful');
 const [days,setDays]=useState(12); const [filter,setFilter]=useState('All'); const [dark,setDark]=useState(()=>read('lp-dark',false));
 useEffect(()=>localStorage.setItem('lp-tasks',JSON.stringify(tasks)),[tasks]);
 useEffect(()=>localStorage.setItem('lp-ideas',JSON.stringify(ideas)),[ideas]);
 useEffect(()=>{localStorage.setItem('lp-dark',JSON.stringify(dark));document.documentElement.dataset.theme=dark?'dark':'light'},[dark]);
 const done=tasks.filter(t=>t.done).length; const score=Math.round(tasks.reduce((n,t)=>n+(t.done?t.impact:0),0)/tasks.reduce((n,t)=>n+t.impact,0)*100);
 const visible=useMemo(()=>filter==='All'?tasks:tasks.filter(t=>t.lane===filter),[tasks,filter]);
 const toggle=id=>setTasks(v=>v.map(t=>t.id===id?{...t,done:!t.done}:t));
 const addTask=e=>{e.preventDefault();const title=new FormData(e.currentTarget).get('task').trim();if(title){setTasks(v=>[...v,{id:Date.now(),title,lane:'Strategy',impact:3,done:false}]);e.currentTarget.reset()}};
 const addIdea=()=>setIdeas(v=>[...v,{id:Date.now(),channel:'Instagram',hook:'A fresh behind-the-scenes launch story',day:'Tue'}]);
 return <div className="app-shell">
  <aside><div className="brand"><div className="brandmark">L</div><span>LaunchPilot</span></div><nav><a className="active" href="#dashboard"><Icon>◫</Icon>Command center</a><a href="#tasks"><Icon>✓</Icon>Launch plan</a><a href="#content"><Icon>✦</Icon>Content studio</a><a href="#audience"><Icon>◎</Icon>Audience</a></nav><div className="pro-card"><span>FOUNDER MODE</span><strong>Make launch day feel boring.</strong><p>Clear priorities. Calm execution.</p></div><button className="theme" onClick={()=>setDark(v=>!v)}>{dark?'☀ Light mode':'☾ Dark mode'}</button></aside>
  <main><header><div><p className="eyebrow">LAUNCH COMMAND CENTER</p><h1 contentEditable suppressContentEditableWarning onBlur={e=>{setName(e.currentTarget.textContent);localStorage.setItem('lp-launch',e.currentTarget.textContent)}}>{name}</h1></div><div className="header-actions"><span className="live"><i/>Autosaved</span><button className="avatar">SV</button></div></header>
  <section className="hero" id="dashboard"><div><p>Launch readiness</p><div className="score"><strong>{score}</strong><span>%</span></div><small>{done} of {tasks.length} milestones complete</small></div><div className="ring" style={{'--score':`${score*3.6}deg`}}><span>{score}%</span></div><div className="countdown"><span>LAUNCH IN</span><strong>{days}</strong><p>days</p><input aria-label="Days until launch" type="range" min="1" max="60" value={days} onChange={e=>setDays(e.target.value)}/></div><div className="hero-copy"><span>Today’s focus</span><strong>{tasks.find(t=>!t.done)?.title||'You are launch ready!'}</strong><p>Finish the highest-impact move before adding more.</p></div></section>
  <section className="grid"><article className="panel tasks" id="tasks"><div className="panel-head"><div><p className="eyebrow">MOMENTUM</p><h2>Launch plan</h2></div><span>{tasks.length-done} open</span></div><div className="filters">{['All','Strategy','Product','Creative','Audience'].map(x=><button className={filter===x?'selected':''} onClick={()=>setFilter(x)} key={x}>{x}</button>)}</div><div className="task-list">{visible.map(t=><div className={`task ${t.done?'done':''}`} key={t.id}><button aria-label={`Toggle ${t.title}`} onClick={()=>toggle(t.id)}>{t.done?'✓':''}</button><div><strong>{t.title}</strong><span>{t.lane} · Impact {t.impact}/5</span></div></div>)}</div><form onSubmit={addTask}><input name="task" placeholder="Add the next clear action…" aria-label="New task"/><button>+</button></form></article>
  <article className="panel" id="content"><div className="panel-head"><div><p className="eyebrow">CONTENT ENGINE</p><h2>This week</h2></div><button className="mini" onClick={addIdea}>+ Idea</button></div><div className="ideas">{ideas.map(i=><div className="idea" key={i.id}><span className="day">{i.day}</span><div><small>{i.channel}</small><strong>{i.hook}</strong></div></div>)}</div><div className="insight"><span>✦</span><p><strong>Launch signal</strong>Your strongest angle is transparency. Turn one lesson into a short story.</p></div></article></section>
  <section className="metrics" id="audience"><div><span>Waitlist</span><strong>248</strong><small>↑ 18 this week</small></div><div><span>Support crew</span><strong>7/10</strong><small>3 invites pending</small></div><div><span>Content queued</span><strong>{ideas.length}</strong><small>Across 4 channels</small></div><div><span>Clarity score</span><strong>8.4</strong><small>Strong positioning</small></div></section>
  <footer>Your launch belongs in the world. Keep going.</footer></main>
 </div>
}
