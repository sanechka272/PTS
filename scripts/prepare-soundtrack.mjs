// Original PTS ambient-electronic instrumental. Generates an exact 8-bar stereo loop.
// Run at build time only; no network, samples or third-party music are required.
import {mkdir,writeFile} from 'node:fs/promises'
const sr=24000,bpm=96,beat=60/bpm,bars=8,duration=bars*4*beat,N=Math.round(sr*duration)
const L=new Float32Array(N),R=new Float32Array(N),tau=Math.PI*2
const hz=m=>440*Math.pow(2,(m-69)/12)
let seed=20261210
const noise=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296*2-1}
function add(start,seconds,pan,voice){
 const left=Math.cos((pan+1)*Math.PI/4),right=Math.sin((pan+1)*Math.PI/4),offset=Math.round(start*sr),len=Math.round(seconds*sr)
 for(let i=0;i<len;i++){const t=i/sr,v=voice(t,i),j=(offset+i+N)%N;L[j]+=v*left;R[j]+=v*right}
}
const chords=[[38,45,48,53,57],[34,41,45,48,53],[41,48,52,55,60],[36,43,46,50,55]]
// Slowly evolving warm, detuned pad voicings with overlapping transitions.
for(let c=0;c<4;c++){
 const start=c*8*beat,notes=chords[c].slice(1)
 notes.forEach((m,k)=>{
  const f=hz(m),d=8*beat+1.5,phase=k*.89+c*.43
  add(start-.42,d,(k-1.5)*.30,t=>{
   const env=Math.min(1,t/.83)*Math.min(1,(d-t)/1.25)
   const v=tau*f*t
   return .071*env*(Math.sin(v+phase)*.45+Math.sin(v*1.003+phase+.4)*.31+Math.sin(v*.997-phase)*.20+Math.sin(v*2+.3)*.09+Math.sin(v*3)*.035)*(.83+.17*Math.sin(tau*.19*t+k))
  })
 })
}
// Muted sub bass: syncopated, sustained, with a second harmonic.
for(let b=0;b<bars;b++){
 const root=chords[Math.floor(b/2)][0],hits=[0,1.5,2.5,3.25]
 hits.forEach((h,k)=>{const f=hz(root+(k===3&&b%2?12:0)),d=beat*(k===0?1.12:k===3?.62:.68)
  add((b*4+h)*beat,d,0,t=>{const env=Math.min(1,t/.025)*Math.min(1,(d-t)/.15)*Math.exp(-t*.9);return .19*env*(Math.sin(tau*f*t)+.23*Math.sin(tau*f*2*t)+.07*Math.sin(tau*f*3*t))})
 })
}
// Soft cinematic kick with pitch envelope, clap texture and sparse hats.
for(let b=0;b<bars;b++){
 for(const h of [0,2,3.5])add((b*4+h)*beat,.31,0,t=>.23*Math.exp(-t*15)*Math.min(1,t/.004)*Math.sin(tau*(46*t+4.7*(1-Math.exp(-t*36)))))
 for(const h of [1,3]){
  let low=0
  add((b*4+h)*beat,.19,.08,t=>{const n=noise();low+=.22*(n-low);return (n-low)*.044*Math.exp(-t*23)*(1+.35*Math.cos(tau*35*t))})
 }
 for(let h=0;h<8;h++){
  let low=0
  add((b*4+h*.5)*beat+(h%2?.035:0),.08,h%2?.38:-.30,t=>{const n=noise();low+=.15*(n-low);return (n-low)*(h%2?.033:.018)*Math.exp(-t*48)})
 }
}
// Original restrained piano-like motif, with stereo dotted-eighth delay.
const motif=[[0,69],[1.5,72],[2.75,76],[4.5,74],[6.5,69],[8,65],[9.5,69],[11,72],[13,70],[14.5,67],[16,69],[17.75,76],[19.25,79],[21,76],[22.5,72],[24,67],[25.5,70],[27,74],[29,72],[30.5,69]]
for(const [p,m] of motif){
 const f=hz(m),d=1.8
 for(let echo=0;echo<4;echo++){
  const gain=.105*Math.pow(.34,echo),pan=echo%2?.55:-.18
  add(p*beat+echo*beat*.75,d,pan,t=>{const a=Math.min(1,t/.008)*Math.exp(-t*3.3)*Math.min(1,(d-t)/.2),v=tau*f*t;return gain*a*(Math.sin(v)*.73+Math.sin(v*2.001)*.18*Math.exp(-t*4)+Math.sin(v*3.002)*.09*Math.exp(-t*8))})
 }
}
// Diffuse, very quiet cross-channel ambience; circular delay preserves the loop.
const l0=L.slice(),r0=R.slice()
for(const [ms,gain] of [[83,.055],[137,.048],[211,.035],[317,.025],[487,.018]]){
 const n=Math.round(sr*ms/1000)
 for(let i=0;i<N;i++){const j=(i+N-n)%N;L[i]+=r0[j]*gain;R[i]+=l0[j]*gain}
}
let peak=0,energy=0
for(let i=0;i<N;i++){L[i]=Math.tanh(L[i]*1.4);R[i]=Math.tanh(R[i]*1.4);peak=Math.max(peak,Math.abs(L[i]),Math.abs(R[i]))}
const out=Buffer.alloc(44+N*4)
out.write('RIFF',0);out.writeUInt32LE(out.length-8,4);out.write('WAVEfmt ',8);out.writeUInt32LE(16,16);out.writeUInt16LE(1,20);out.writeUInt16LE(2,22);out.writeUInt32LE(sr,24);out.writeUInt32LE(sr*4,28);out.writeUInt16LE(4,32);out.writeUInt16LE(16,34);out.write('data',36);out.writeUInt32LE(N*4,40)
const gain=.88/Math.max(.001,peak)
for(let i=0;i<N;i++){const l=L[i]*gain,r=R[i]*gain;energy+=(l*l+r*r)*.5;out.writeInt16LE(Math.round(l*32767),44+i*4);out.writeInt16LE(Math.round(r*32767),46+i*4)}
await mkdir('public/audio',{recursive:true});await writeFile('public/audio/pts-after-dark.wav',out)
console.log('[audio] AFTER DARK: '+duration.toFixed(1)+'s stereo loop, '+Math.round(out.length/1024)+' KiB, RMS '+(20*Math.log10(Math.sqrt(energy/N))).toFixed(1)+' dBFS')
