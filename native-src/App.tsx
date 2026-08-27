import { Pressable, Text, TextInput, View } from 'react-native';
import { Link } from 'expo-router';
import {useEffect,useMemo,useState} from 'react';
import {starterIdeas,starterTasks} from './data';

const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))||fallback}catch{return fallback}};
const Icon=({children})=><Text className="icon" aria-hidden="true">{children}</Text>;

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
 return <View className="app-shell">
  <View><View className="brand"><View className="brandmark">L</View><Text>LaunchPilot</Text></View><View><Link className="active" href="#dashboard"><Icon>◫</Icon>Command center</Link><Link href="#tasks"><Icon>✓</Icon>Launch plan</Link><Link href="#content"><Icon>✦</Icon>Content studio</Link><Link href="#audience"><Icon>◎</Icon>Audience</Link></View><View className="pro-card"><Text>FOUNDER MODE</Text><Text>Make launch day feel boring.</Text><Text>Clear priorities. Calm execution.</Text></View><Pressable className="theme" onPress={()=>setDark(v=>!v)}>{dark?'☀ Light mode':'☾ Dark mode'}</Pressable></View>
  <View><View><View><Text className="eyebrow">LAUNCH COMMAND CENTER</Text><Text contentEditable suppressContentEditableWarning onBlur={e=>{setName(e.currentTarget.textContent);localStorage.setItem('lp-launch',e.currentTarget.textContent)}}>{name}</Text></View><View className="header-actions"><Text className="live"><i/>Autosaved</Text><Pressable className="avatar">SV</Pressable></View></View>
  <View className="hero" id="dashboard"><View><Text>Launch readiness</Text><View className="score"><Text>{score}</Text><Text>%</Text></View><Text>{done} of {tasks.length} milestones complete</Text></View><View className="ring" style={{'--score':`${score*3.6}deg`}}><Text>{score}%</Text></View><View className="countdown"><Text>LAUNCH IN</Text><Text>{days}</Text><Text>days</Text><TextInput aria-label="Days until launch" type="range" min="1" max="60" value={days} onChange={e=>setDays(e.target.value)}/></View><View className="hero-copy"><Text>Today’s focus</Text><Text>{tasks.find(t=>!t.done)?.title||'You are launch ready!'}</Text><Text>Finish the highest-impact move before adding more.</Text></View></View>
  <View className="grid"><View className="panel tasks" id="tasks"><View className="panel-head"><View><Text className="eyebrow">MOMENTUM</Text><Text>Launch plan</Text></View><Text>{tasks.length-done} open</Text></View><View className="filters">{['All','Strategy','Product','Creative','Audience'].map(x=><Pressable className={filter===x?'selected':''} onPress={()=>setFilter(x)} key={x}>{x}</Pressable>)}</View><View className="task-list">{visible.map(t=><View className={`task ${t.done?'done':''}`} key={t.id}><Pressable aria-label={`Toggle ${t.title}`} onPress={()=>toggle(t.id)}>{t.done?'✓':''}</Pressable><View><Text>{t.title}</Text><Text>{t.lane} · Impact {t.impact}/5</Text></View></View>)}</View><View onSubmit={addTask}><TextInput name="task" placeholder="Add the next clear action…" aria-label="New task"/><Pressable>+</Pressable></View></View>
  <View className="panel" id="content"><View className="panel-head"><View><Text className="eyebrow">CONTENT ENGINE</Text><Text>This week</Text></View><Pressable className="mini" onPress={addIdea}>+ Idea</Pressable></View><View className="ideas">{ideas.map(i=><View className="idea" key={i.id}><Text className="day">{i.day}</Text><View><Text>{i.channel}</Text><Text>{i.hook}</Text></View></View>)}</View><View className="insight"><Text>✦</Text><Text><Text>Launch signal</Text>Your strongest angle is transparency. Turn one lesson into a short story.</Text></View></View></View>
  <View className="metrics" id="audience"><View><Text>Waitlist</Text><Text>248</Text><Text>↑ 18 this week</Text></View><View><Text>Support crew</Text><Text>7/10</Text><Text>3 invites pending</Text></View><View><Text>Content queued</Text><Text>{ideas.length}</Text><Text>Across 4 channels</Text></View><View><Text>Clarity score</Text><Text>8.4</Text><Text>Strong positioning</Text></View></View>
  <View>Your launch belongs in the world. Keep going.</View></View>
 </View>
}
