'use client'
type AudioEngine={ctx:AudioContext;master:GainNode;site:GainNode;game:GainNode;filter:BiquadFilterNode;timer:number;beat:number;track:HTMLAudioElement;source:MediaElementAudioSourceNode}
let engine:AudioEngine|null=null,enabled=false,gravity=false,peek=false,world=0,playingGame=false
const key='pts-sound-v1'
export function soundPreference(){try{return localStorage.getItem(key)==='on'}catch{return false}}
function note(bus:AudioNode,frequency:number,time:number,duration:number,volume:number,type:OscillatorType='triangle'){
 if(!engine)return
 const ctx=engine.ctx,o=ctx.createOscillator(),g=ctx.createGain()
 o.type=type;o.frequency.value=frequency;g.gain.setValueAtTime(.0001,time);g.gain.exponentialRampToValueAtTime(Math.max(.0002,volume),time+.012);g.gain.exponentialRampToValueAtTime(.0001,time+duration)
 o.connect(g);g.connect(bus);o.start(time);o.stop(time+duration+.025);o.onended=()=>{o.disconnect();g.disconnect()}
}
function updateMix(){
 if(!engine)return
 const {ctx,master,site,game,filter}=engine,t=ctx.currentTime
 master.gain.setTargetAtTime(enabled&&!document.hidden ? .65 : 0,t,.12)
 site.gain.setTargetAtTime(playingGame ? 0 : peek ? .09 : .56,t,.40)
 game.gain.setTargetAtTime(playingGame ? .22 : peek ? .20 : 0,t,.3)
 filter.frequency.setTargetAtTime(playingGame?3500:peek?1900:420,t,2.2)
}
function tick(){
 if(!engine||!enabled||document.hidden||engine.ctx.state!=='running')return
 const e=engine,t=e.ctx.currentTime+.025,n=e.beat++,rate=gravity ? .6 : 1
 if(playingGame||peek){
  const f=110*Math.pow(2,[0,3,7,10,7,3,12,10][n%8]/12)
  note(e.game,f*2,t,.17/rate,.075,'square')
  if(world>=1&&n%2===0)note(e.game,f/2,t,.26/rate,.05,'triangle')
  if(world>=2)note(e.game,f*4,t,.075/rate,.027,'sine')
  if(world>=3&&n%4===0)note(e.game,46,t,.09/rate,.06,'sawtooth')
  if(world>=4&&n%2===1)note(e.game,f*1.5,t,.14/rate,.028,'square')
 }
}
function restart(){if(!engine)return;window.clearInterval(engine.timer);engine.timer=window.setInterval(tick,gravity?330:198)}
export async function activateSound(on:boolean){
 enabled=on;try{localStorage.setItem(key,on?'on':'off')}catch{}
 if(!on){if(engine){updateMix();engine.track.pause();window.clearInterval(engine.timer);engine.timer=0}return}
 if(!engine){
  const AudioContextCtor=window.AudioContext??(window as Window&{webkitAudioContext?:typeof AudioContext}).webkitAudioContext
  if(!AudioContextCtor)return
  const ctx=new AudioContextCtor(),master=ctx.createGain(),site=ctx.createGain(),game=ctx.createGain(),filter=ctx.createBiquadFilter()
  filter.type='lowpass';filter.frequency.value=420;master.gain.value=0;site.gain.value=0;game.gain.value=0
  site.connect(master);game.connect(filter);filter.connect(master);master.connect(ctx.destination)
  const track=document.createElement('audio');track.src='/audio/pts-after-dark.wav';track.loop=true;track.preload='none';track.preservesPitch=true;track.playbackRate=gravity ? .6 : 1
  const source=ctx.createMediaElementSource(track);source.connect(site)
  engine={ctx,master,site,game,filter,timer:0,beat:0,track,source}
 }
 const current=engine
 // Both operations start in the user gesture, before awaiting either promise.
 const resume=current.ctx.resume().catch(()=>{})
 const play=document.hidden?Promise.resolve():current.track.play().catch(()=>{})
 await Promise.all([resume,play]);if(engine!==current||!enabled)return
 updateMix();restart()
}
export function setSoundGravity(on:boolean){gravity=on;if(engine){engine.track.playbackRate=on ? .6 : 1;if(enabled)restart()}}
export function setGamePeek(on:boolean){peek=on;updateMix()}
export function setGameWorld(level:number,active=true){world=Math.max(0,Math.min(4,level));playingGame=active;updateMix()}
export function coinSound(){if(!engine||!enabled)return;const t=engine.ctx.currentTime;note(engine.master,740,t,.095,.11,'square');note(engine.master,1110,t+.085,.13,.075,'square')}
export function hitSound(){if(!engine||!enabled)return;note(engine.master,95,engine.ctx.currentTime,.2,.10,'triangle')}
export function soundVisibility(){if(engine){if(document.hidden)engine.track.pause();else if(enabled)void engine.track.play().catch(()=>{})}updateMix()}
export function disposeSound(){if(!engine)return;window.clearInterval(engine.timer);engine.track.pause();engine.track.removeAttribute('src');engine.track.load();engine.source.disconnect();void engine.ctx.close().catch(()=>{});engine=null}

export type UIEffect='hover'|'click'|'open'|'close'|'gravity'|'navigate'|'ready'|'checkmate'
let lastEffect=0
export function playEffect(kind:UIEffect){
 if(!engine||!enabled||document.hidden||engine.ctx.state!=='running')return
 const t=engine.ctx.currentTime
 if(kind==='hover'&&t-lastEffect<.095)return
 lastEffect=t
 const bus=engine.master
 if(kind==='checkmate'){note(bus,58,t,.32,.12,'sine');note(bus,115,t+.02,.17,.075,'triangle');note(bus,660,t+.065,.16,.022,'sine');return}
 if(kind==='hover'){note(bus,610,t,.045,.018,'sine');return}
 if(kind==='click'){note(bus,210,t,.075,.040,'triangle');note(bus,880,t+.013,.045,.024,'sine');return}
 if(kind==='open'||kind==='navigate'){
  note(bus,130,t,.18,.065,'sine');note(bus,261.63,t+.045,.14,.045,'triangle');note(bus,523.25,t+.10,.12,.023,'sine');return
 }
 if(kind==='close'){note(bus,330,t,.09,.045,'triangle');note(bus,147,t+.045,.13,.06,'sine');return}
 if(kind==='gravity'){note(bus,130.81,t,.32,.045,'sine');note(bus,196,t+.09,.35,.033,'triangle');note(bus,392,t+.17,.29,.024,'sine');return}
 note(bus,523.25,t,.10,.045,'sine');note(bus,783.99,t+.065,.18,.027,'triangle')
}
