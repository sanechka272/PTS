export type FramePolicy='blocked'|'unknown'|'no-block-header'

function matchSource(token:string,parent:URL,target:URL):boolean|null{
 const t=token.toLowerCase()
 if(t==="'none'")return false
 if(t==="'self'")return parent.origin===target.origin
 if(t==='*')return true
 if(/^[a-z][a-z0-9+.-]*:$/.test(t))return parent.protocol===t||(t==='http:'&&parent.protocol==='https:')
 const match=t.match(/^(?:(https?):\/\/)?(\*\.)?([a-z0-9.-]+)(?::(\*|\d+))?(?:\/.*)?$/)
 if(!match)return null
 const [,scheme,wild,host,port]=match
 const proto=scheme?scheme+':':target.protocol
 if(parent.protocol!==proto&&!(proto==='http:'&&parent.protocol==='https:'))return false
 if(wild?!parent.hostname.endsWith('.'+host):parent.hostname!==host)return false
 if(port==='*')return true
 const actual=parent.port||(parent.protocol==='https:'?'443':'80')
 return port?actual===port:actual===(parent.protocol==='https:'?'443':'80')
}
export function inspectFramePolicy(parentOrigin:string,targetOrigin:string,xfo:string,csp:string,ok=true):FramePolicy{
 const parent=new URL(parentOrigin),target=new URL(targetOrigin)
 const ancestors=Array.from(csp.matchAll(/(?:^|[;,])\s*frame-ancestors\s+([^;,]+)/gi),m=>m[1].trim())
 if(ancestors.length){
  let unknown=false
  for(const policy of ancestors){
   const outcomes=policy.split(/\s+/).map(token=>matchSource(token,parent,target))
   if(outcomes.includes(true))continue
   if(outcomes.includes(null)){unknown=true;continue}
   return 'blocked'
  }
  return unknown||!ok?'unknown':'no-block-header'
 }
 if(/\bDENY\b/i.test(xfo)||(/\bSAMEORIGIN\b/i.test(xfo)&&target.origin!==parent.origin))return 'blocked'
 return !ok||xfo&&!/\bSAMEORIGIN\b/i.test(xfo)?'unknown':'no-block-header'
}
